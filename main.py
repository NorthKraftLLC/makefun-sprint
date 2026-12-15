import glob,os,bisect
j=os.getenv;d=j('MAKEFUN_INPUT_DIR','/input');o=j('MAKEFUN_OUTPUT_DIR','/output');f=glob.glob(d+'/*.in')[0];a=open(f).read().split();i=1;n=int(a[0]);r=[]
for _ in[0]*n:
 k=int(a[i]);v=map(int,a[i+1:i-~k]);i+=k+1;b=[]
 for x in v:
  if(p:=bisect.bisect_left(b,x))==len(b):b+=[x]
  else:b[p]=x
 r+=len(b),
print(*r,sep='\n',file=open(o+f[len(d):-2]+'out','w'))