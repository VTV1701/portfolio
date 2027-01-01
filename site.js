const $=s=>document.querySelector(s)
const d=$('dialog'),big=$('dialog img')
document.querySelectorAll('.shot').forEach(b=>b.onclick=()=>{
 const img=b.querySelector('img');big.src=img.src;big.alt=img.alt;big.className='';d.showModal();d.scrollTo(0,0)
})
d.onclick=e=>{if(e.target===big)big.classList.toggle('zoom');else d.close()}
const dl=$('#download1')
if(dl)dl.onclick=async e=>{
 e.preventDefault()
 if(dl.dataset.loading)return
 dl.dataset.loading='1';const label=dl.textContent;dl.textContent='Đang chuẩn bị tệp…'
 window.parts=[]
 try{
  const bytes=[]
  for(let i=0;i<2;i++){
   await new Promise((resolve,reject)=>{
    const s=document.createElement('script')
    s.src='word-'+i+'.js';s.onload=resolve;s.onerror=reject;document.head.append(s)
   })
   const raw=atob(window.parts[i]),u=new Uint8Array(raw.length)
   for(let j=0;j<raw.length;j++)u[j]=raw.charCodeAt(j)
   bytes.push(u)
  }
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(bytes,{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}))
  a.download=dl.download;document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  dl.textContent=label
 }catch{dl.textContent='Tải chưa thành công · Thử lại'}
 finally{delete dl.dataset.loading;delete window.parts}
}
