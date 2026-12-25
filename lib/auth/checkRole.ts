import {getUser} from "../firestore/userService";
/** Checks the role saved in a user's Firestore profile. */
export async function checkRole(uid:string,role:string):Promise<boolean>{if(!uid||!role)return false;try{const profile=await getUser(uid) as {role?:string}|null;return profile?.role===role;}catch(error){console.error("Role verification failed:",error);return false;}}
