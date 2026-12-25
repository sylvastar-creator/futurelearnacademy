"use client";

import {

useState,

useEffect,

} from "react";

import {

auth

} from "@/lib/firebase";

import {

getUser

} from "@/lib/firestore/userService";

export default function useProfile(){

const [profile,setProfile]=

useState<any>(null);

useEffect(()=>{

async function load(){

if(!auth.currentUser) return;

const data=

await getUser(auth.currentUser.uid);

setProfile(data);

}

load();

},[]);

return profile;

}