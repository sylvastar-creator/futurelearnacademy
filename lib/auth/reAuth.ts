import {

EmailAuthProvider,

reauthenticateWithCredential,

} from "firebase/auth";

import { auth } from "../firebase";

export async function reAuthenticate(

password: string

){

if(!auth.currentUser) return;

const credential=

EmailAuthProvider.credential(

auth.currentUser.email!,

password

);

return await reauthenticateWithCredential(

auth.currentUser,

credential

);

}