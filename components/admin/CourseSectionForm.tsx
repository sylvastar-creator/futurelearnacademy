"use client";

import { useState } from "react";

export default function CourseSectionForm({

initialData,

onSubmit,

}:any){

const [form,setForm]=useState({

title:initialData?.title || "",

description:initialData?.description || "",

order:initialData?.order || 1,

freePreview:

initialData?.freePreview || false,

});

function change(e:any){

const {

name,

value,

type,

checked,

}=e.target;

setForm({

...form,

[name]:

type==="checkbox"

?

checked

:

value,

});

}

return(

<form

onSubmit={(e)=>{

e.preventDefault();

onSubmit(form);

}}

className="bg-white rounded-xl shadow p-8 space-y-5"

>

<input

name="title"

placeholder="Section Title"

value={form.title}

onChange={change}

className="border p-3 rounded w-full"

/>

<textarea

name="description"

rows={4}

placeholder="Description"

value={form.description}

onChange={change}

className="border p-3 rounded w-full"

/>

<input

type="number"

name="order"

value={form.order}

onChange={change}

className="border p-3 rounded w-full"

/>

<label className="flex gap-3">

<input

type="checkbox"

name="freePreview"

checked={form.freePreview}

onChange={change}

/>

Free Preview

</label>

<button

className="bg-cyan-600 text-white px-6 py-3 rounded-lg"

>

Save Section

</button>

</form>

);

}