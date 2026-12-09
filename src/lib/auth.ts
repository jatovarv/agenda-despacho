const bytes=(n:number)=>crypto.getRandomValues(new Uint8Array(n));
const hex=(b:ArrayBuffer|Uint8Array)=>Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
// Se conserva el hash de la contraseña del usuario único (ADMIN / admin) aunque no exista login.
export async function hashPassword(password:string,salt=hex(bytes(16)),iterations=600000){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
 return `pbkdf2$${iterations}$${salt}$${hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations},key,256))}`;
}
export const safeUser=(u:any)=>u?({id:u.id,username:u.username,name:u.name,team:u.team,role:u.role,active:!!u.active,mustChange:!!u.must_change}):null;
