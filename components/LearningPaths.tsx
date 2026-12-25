export default function LearningPaths() {

const paths=[
"AI Engineer",
"Data Scientist",
"Python Developer",
"Linux Administrator",
"Prompt Engineer",
"Machine Learning Engineer"
]

return(

<section className="py-24">

<div className="max-w-7xl mx-auto px-6">

<h2 className="text-5xl font-bold text-center mb-16">
Career Learning Paths
</h2>

<div className="grid md:grid-cols-3 gap-8">

{paths.map((item,index)=>(

<div
key={index}
className="rounded-2xl bg-cyan-500 text-white p-10 text-center text-2xl font-bold hover:scale-105 transition">

{item}

</div>

))}

</div>

</div>

</section>

)

}