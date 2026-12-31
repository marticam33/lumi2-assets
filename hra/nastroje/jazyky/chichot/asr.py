import sherpa_onnx as S,subprocess,numpy as np,sys,glob
E=glob.glob('/tmp/asr/**/*small-encoder.int8.onnx',recursive=True)[0];D=E.replace('encoder','decoder');T=glob.glob('/tmp/asr/**/*small-tokens.txt',recursive=True)[0]
R={}
def rec(l):
  if l not in R:R[l]=S.OfflineRecognizer.from_whisper(encoder=E,decoder=D,tokens=T,language=l,num_threads=4)
  return R[l]
def tx(f,a=0,d=28,l=''):
  x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-ss',str(a),'-t',str(d),'-i',f,'-ac','1','-ar','16000','-f','f32le','-']),'f4')
  s=rec(l).create_stream();s.accept_waveform(16000,x);rec(l).decode_stream(s);return s.result.lang,s.result.text
