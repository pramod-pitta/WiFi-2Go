const DB='wifi2go-v1';
function open(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{r.result.createObjectStore('items',{keyPath:'id'});r.result.createObjectStore('settings');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function tx(store,mode,step){const db=await open();return new Promise((resolve,reject)=>{const t=db.transaction(store,mode);const r=step(t.objectStore(store));t.oncomplete=()=>{db.close();resolve(r.result);};t.onabort=t.onerror=()=>{db.close();reject(t.error||r.error);};});}
export const getItems=()=>tx('items','readonly',s=>s.getAll());
export const putItem=item=>tx('items','readwrite',s=>s.put(item));
export const removeItem=id=>tx('items','readwrite',s=>s.delete(id));
export const getSetting=key=>tx('settings','readonly',s=>s.get(key));
export const putSetting=(key,value)=>tx('settings','readwrite',s=>s.put(value,key));
