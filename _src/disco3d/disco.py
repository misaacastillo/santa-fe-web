# Disco de freno rectificándose. Uso: blender -b --python disco.py -- <cuadros a:b | a,b> <vista d|m> <muestras> <salida>
import bpy, bmesh, math, sys, os, json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
a=sys.argv[sys.argv.index('--')+1:]
FR=list(range(*[int(x) for x in a[0].split(':')])) if ':' in a[0] else [int(x) for x in a[0].split(',')]
VISTA,SPP,OUT=a[1],int(a[2]),a[3]
N=96; R=math.radians
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def ob(n,me,par=None):
    o=bpy.data.objects.new(n,me); sc.collection.objects.link(o); o.parent=par; return o
def emp(n,loc=(0,0,0),par=None):
    o=ob(n,None,par); o.location=loc; return o
rig=emp('rig'); rig.location=(1.02,-.06,0); rig.rotation_euler=(R(-22),R(-27),0)
giro=emp('giro',par=rig)
def torno(n,prof,mat,par,seg=192,cerrado=True,suave=True):
    # revoluciona un perfil (r,z)
    v=[];f=[];k=len(prof)
    for i in range(seg):
        t=2*math.pi*i/seg
        v+=[(r*math.cos(t),r*math.sin(t),z) for r,z in prof]
    for i in range(seg):
        j=(i+1)%seg
        for p in range(k if cerrado else k-1):
            q=(p+1)%k; f.append((i*k+p,j*k+p,j*k+q,i*k+q))
    me=bpy.data.meshes.new(n); me.from_pydata(v,[],f); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    me.materials.append(mat); o=ob(n,me,par)
    b=o.modifiers.new('b','BEVEL'); b.width=.012; b.segments=3; b.limit_method='ANGLE'; b.angle_limit=R(40)
    for p in me.polygons: p.use_smooth=True
    o.modifiers.new('w','WEIGHTED_NORMAL').keep_sharp=True
    return o
class M:
    def __init__(s,n):
        s.m=bpy.data.materials.new(n); s.m.use_nodes=True; s.n=s.m.node_tree; s.b=s.n.nodes['Principled BSDF']; s.tc=s.n.nodes.new('ShaderNodeTexCoord').outputs['Object']
    def l(s,x,y): s.n.links.new(x,y)
    def nz(s,scale,det=4,vec=None):
        t=s.n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=det; s.l(vec or s.tc,t.inputs['Vector']); return t.outputs['Fac']
    def op(s,o,x,y,z=None):
        t=s.n.nodes.new('ShaderNodeMath'); t.operation=o
        for i,v in enumerate((x,y,z)):
            if v is None: continue
            if isinstance(v,(int,float)): t.inputs[i].default_value=v
            else: s.l(v,t.inputs[i])
        return t.outputs[0]
    def mr(s,v,lo,hi,to0=0,to1=1):
        t=s.n.nodes.new('ShaderNodeMapRange')
        for i,x in enumerate((v,lo,hi,to0,to1)):
            if isinstance(x,(int,float)): t.inputs[i].default_value=x
            else: s.l(x,t.inputs[i])
        return t.outputs[0]
    def mix(s,f,x,y):
        t=s.n.nodes.new('ShaderNodeMix'); t.data_type='RGBA'
        if isinstance(f,(int,float)): t.inputs[0].default_value=f
        else: s.l(f,t.inputs[0])
        for i,v in ((6,x),(7,y)):
            if isinstance(v,tuple): t.inputs[i].default_value=(*v,1)
            else: s.l(v,t.inputs[i])
        return t.outputs[2]
    def set(s,k,v):
        if isinstance(v,(int,float)): s.b.inputs[k].default_value=v
        elif isinstance(v,tuple): s.b.inputs[k].default_value=(*v,1)
        else: s.l(v,s.b.inputs[k])
    def bump(s,h,st,d):
        t=s.n.nodes.new('ShaderNodeBump'); t.inputs['Strength'].default_value=st if isinstance(st,(int,float)) else 1; t.inputs['Distance'].default_value=d
        if not isinstance(st,(int,float)): s.l(st,t.inputs['Strength'])
        s.l(h,t.inputs['Height']); s.l(t.outputs['Normal'],s.b.inputs['Normal'])
def metal(n,col,ro,me=1.0,bs=60,bd=.004):
    m=M(n); m.set('Base Color',col); m.set('Metallic',me); m.set('Roughness',m.mr(m.nz(7),.3,.7,ro-.07,ro+.1)); m.bump(m.nz(bs,6),.3,bd); return m.m
# ---- fundición con óxido (cuerpo y canto) ----
def oxido(m):
    g=m.nz(5.5,8); f=m.nz(38,8)
    c=m.mix(m.mr(g,.38,.62),(.055,.030,.020),(.21,.075,.026)); c=m.mix(m.mr(f,.50,.72),c,(.30,.125,.045)); return m.mix(m.mr(f,.40,.28),c,(.030,.020,.016))
FU=M('fundicion'); o=oxido(FU); q=FU.mr(FU.nz(3.4,7),.46,.66)
FU.set('Base Color',FU.mix(q,(.060,.060,.063),o)); FU.set('Metallic',FU.mr(q,0,1,.75,0)); FU.set('Roughness',FU.mr(q,0,1,.48,.85)); FU.bump(FU.nz(48,8),.55,.012)
# ---- pista: gastada (r<rs) / rectificada (r>rs) ----
P=M('pista'); sep=P.n.nodes.new('ShaderNodeSeparateXYZ'); P.l(P.tc,sep.inputs[0]); x,y=sep.outputs[0],sep.outputs[1]
r=P.op('SQRT',P.op('ADD',P.op('MULTIPLY',x,x),P.op('MULTIPLY',y,y)),0)
rs=P.n.nodes.new('ShaderNodeValue'); rs.name='rs'
hecho=P.mr(r,P.op('SUBTRACT',rs.outputs[0],.006),rs.outputs[0])
cv=P.n.nodes.new('ShaderNodeCombineXYZ'); P.l(r,cv.inputs[0]); rv=cv.outputs[0]
fino=P.nz(330,3,rv); medio=P.nz(70,4,rv); surco=P.nz(24,6,rv)
ox=oxido(P); cub=P.op('ADD',P.nz(4.2,8),P.op('MULTIPLY',P.op('SUBTRACT',surco,.5),.75))
q=P.mr(cub,.40,.58)
gast=P.mix(q,P.mix(P.mr(medio,.35,.65),(.10,.095,.092),(.24,.225,.215)),ox)
nuevo=P.mix(P.mr(fino,.35,.65),(.40,.405,.415),(.54,.545,.555))
P.set('Base Color',P.mix(hecho,gast,nuevo))
P.set('Metallic',P.op('MAXIMUM',hecho,P.mr(q,0,1,.85,.05)))
rg=P.mr(q,0,1,.46,.88); mm=P.n.nodes.new('ShaderNodeMix'); mm.data_type='FLOAT'; P.l(hecho,mm.inputs[0]); P.l(rg,mm.inputs[2]); mm.inputs[3].default_value=.31; P.l(mm.outputs[0],P.b.inputs['Roughness'])
an=P.op('MULTIPLY',hecho,.82); P.l(an,P.b.inputs['Anisotropic'])
tg=P.n.nodes.new('ShaderNodeTangent'); tg.direction_type='RADIAL'; tg.axis='Z'; P.l(tg.outputs[0],P.b.inputs['Tangent'])
hv=P.op('ADD',P.op('MULTIPLY',surco,1.0),P.op('MULTIPLY',P.nz(60,8),.5)); hn=P.op('MULTIPLY',fino,.022)
hm=P.n.nodes.new('ShaderNodeMix'); hm.data_type='FLOAT'; P.l(hecho,hm.inputs[0]); P.l(hv,hm.inputs[2]); P.l(hn,hm.inputs[3]); P.bump(hm.outputs[0],.5,.03)
# ---- geometría del disco (z hacia cámara) ----
Ro,Ri=1.30,.78
torno('pista_f',[(Ri,0),(Ro,0),(Ro,-.085),(Ri,-.085)],P.m,giro)
torno('pista_t',[(Ri,-.185),(Ro,-.185),(Ro,-.27),(Ri,-.27)],FU.m,giro)
torno('campana',[(.32,.30),(.665,.30),(.70,.265),(.715,-.02),(.80,-.055),(.80,-.085),(.66,-.085),(.63,.21),(.32,.21)],FU.m,giro)
me=bpy.data.meshes.new('al'); vv=[];ff=[]
for i in range(40):
    t=2*math.pi*i/40; c,s=math.cos(t),math.sin(t); b=len(vv)
    for rr,w in ((.82,.016),(1.285,.022)):
        for sg in (-1,1):
            for z in (-.08,-.19): vv.append((rr*c-sg*w*s,rr*s+sg*w*c,z))
    ff+=[(b+i_,b+j,b+k,b+l) for i_,j,k,l in ((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3))]
me.from_pydata(vv,[],ff); me.materials.append(FU.m); ob('aletas',me,giro)
NEG=metal('negro',(.012,.012,.013),.42,.6); ACE=metal('acero',(.42,.43,.44),.26); HUE=M('hueco'); HUE.set('Base Color',(.002,.002,.002)); HUE.set('Roughness',1.0)
def cil(n,r0,z0,z1,mat,par,loc=(0,0),seg=64,sides=None):
    o=torno(n,[(0,z0),(r0,z0),(r0,z1),(0,z1)],mat,par,seg=sides or seg,cerrado=False); o.location=(*loc,0); 
    if sides:
        for p in o.data.polygons: p.use_smooth=False
    return o
for i in range(5):  # agujeros de bulón (con bisel de acero gastado)
    t=2*math.pi*i/5+.3; L=(.51*math.cos(t),.51*math.sin(t))
    cil(f'ag{i}',.062,.285,.3035,HUE.m,giro,L,40); 
    an_=torno(f'an{i}',[(.062,.299),(.076,.299),(.076,.306),(.062,.3045)],ACE,giro,40); an_.location=(*L,0)
t=.3+math.pi/5; cil('ag_t',.03,.285,.3035,HUE.m,giro,(.51*math.cos(t),.51*math.sin(t)),32)
# eje y cono de la máquina
torno('cono',[(0,.62),(.12,.62),(.14,.60),(.14,.47),(.27,.44),(.345,.33),(.345,.302),(0,.302)],ACE,giro,cerrado=False)
cil('tuerca',.115,.60,.74,NEG,giro,sides=6); cil('punta',.055,.74,.90,ACE,giro)
cil('eje',.24,-1.6,-.2,NEG,rig)
# ---- cabezal con la piedra ----
A=R(146)     # ángulo del contacto en el plano del disco
cab=emp('cabezal',par=rig); cab.rotation_euler=(0,0,A)
car=emp('carro',par=cab)     # x local = radio
rueda=emp('rueda',par=car)
PD=M('piedra'); s1=PD.nz(110,2); PD.set('Base Color',PD.mix(PD.mr(s1,.52,.60),(.115,.125,.15),(.42,.44,.48))); PD.set('Roughness',.95); PD.bump(PD.nz(130,4),.9,.012)
RP=.36
torno('piedra',[(.20,.004),(RP,.004),(RP,.20),(.20,.20)],PD.m,rueda,128)
torno('plato',[(0,.20),(RP+.012,.20),(RP+.012,.245),(.20,.285),(.17,.40),(0,.40)],ACE,rueda,128,cerrado=False)
for i in range(6):
    t=2*math.pi*i/6; cil(f'tp{i}',.026,.24,.275,NEG,rueda,(.275*math.cos(t),.275*math.sin(t)),sides=6)
torno('motor',[(0,.40),(.215,.40),(.235,.42),(.235,1.0),(.20,1.04),(0,1.04)],NEG,car,96,cerrado=False)
for z in (.5,.58,.66,.74,.82,.9): torno(f'al{z}',[(.23,z),(.262,z),(.262,z+.022),(.23,z+.022)],NEG,car,96)
RJ=M('rojo'); RJ.set('Base Color',(.62,.018,.018)); RJ.set('Roughness',.35); RJ.set('Coat Weight',.4); torno('banda',[(.236,.945),(.242,.945),(.242,.985),(.236,.985)],RJ.m,car,96)
def caja(n,dim,loc,mat,par):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); 
    for v in bm.verts: v.co=Vector((v.co.x*dim[0],v.co.y*dim[1],v.co.z*dim[2]))
    me=bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); me.materials.append(mat); o=ob(n,me,par); o.location=loc
    b=o.modifiers.new('b','BEVEL'); b.width=.025; b.segments=3; return o
caja('brazo',(3.2,.26,.20),(1.75,0,.70),NEG,car); caja('guia',(3.2,.05,.03),(1.75,0,.815),ACE,car)
# ---- luces ----
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.82,.86,1); w.node_tree.nodes['Background'].inputs[1].default_value=.07
def area(loc,sx,sy,pot,col=(1,1,1),tgt=(1.02,0,0)):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=pot; l.color=col
    q_=ob('a',l); q_.location=loc; q_.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return q_
area((-2.2,4.2,4.6),0.55,4.0,190,(.95,.97,1)); area((5.6,2.2,3.4),.35,3,14,(1,.97,.93)); area((1.2,-4.6,3.2),4.5,.5,16,(.9,.95,1)); area((4.6,-2.4,-2.2),1.6,3,70,(1,.10,.08))
fuego=bpy.data.lights.new('f','POINT'); fuego.color=(1,.42,.10); fuego.shadow_soft_size=.05; fo=ob('f',fuego,car); fo.location=(-RP*.45,RP*1.0,.07)
# ---- animación ----
def ease(t): t=max(0,min(1,t)); return t*t*(3-2*t)
I0,I1=12,84
def estado(f):
    k=(f-I0)/(I1-I0); s=max(0,min(1,k)); s=s*.9+ease(s)*.1
    rs_=1.315-(1.315-.775)*s
    ent=ease(f/I0) if f<I0 else 1; sal=ease((f-I1)/(N-1-I1)) if f>I1 else 0
    corte=1 if I0<=f<=I1 else 0
    return rs_,(1-ent)*.85+sal*.0,(1-ent)*.30+sal*.42,corte,sal
cam=bpy.data.cameras.new('c'); co=ob('c',cam); sc.camera=co; cam.sensor_width=36; cam.lens=70
if VISTA=='d': sc.render.resolution_x,sc.render.resolution_y=1440,810
else: sc.render.resolution_x,sc.render.resolution_y=760,760; cam.lens=96
def pose(f):
    rs_,dr,dz,corte,sal=estado(f)
    P.n.nodes['rs'].outputs[0].default_value=rs_
    giro.rotation_euler=(0,0,R(9*f)); rueda.rotation_euler=(0,0,R(-47*f))
    car.location=(rs_+RP+dr+sal*.9,0,dz); fuego.energy=26*corte
    z=10.2-.8*ease(f/(N-1)); co.location=((0 if VISTA=='d' else .93)+(.0),.0,z)
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=d.type=='METAL'
c=sc.cycles; c.device='GPU'; c.samples=SPP; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=5; c.use_adaptive_sampling=True; c.adaptive_threshold=.03
sc.render.film_transparent=True; sc.render.use_persistent_data=True; sc.render.image_settings.file_format='PNG'
sc.view_settings.view_transform='Khronos PBR Neutral'
os.makedirs(OUT,exist_ok=True); datos=[]
for f in range(N):   # punto de contacto en pantalla, para las chispas en vivo
    pose(f); bpy.context.view_layer.update()
    # borde de la piedra que mira hacia donde sale el disco
    pc=car.matrix_world@Vector((-RP*.45,RP*.9,.01)); pc2=car.matrix_world@Vector((-RP*.45,RP*.9+.25,.05)); ctr=rig.matrix_world@Vector((0,0,0))
    p=world_to_camera_view(sc,co,pc); q0=world_to_camera_view(sc,co,pc2); asp=sc.render.resolution_y/sc.render.resolution_x
    dx,dy=(q0.x-p.x),-(q0.y-p.y)*asp; L=math.hypot(dx,dy)
    datos.append([round(p.x,4),round(1-p.y,4),round(dx/L,3),round(dy/L,3),estado(f)[3]])
json.dump(datos,open(f'{OUT}/contacto.json','w'))
for f in FR:
    pose(f); sc.render.filepath=f'{OUT}/{f:03d}.png'; bpy.ops.render.render(write_still=True)
