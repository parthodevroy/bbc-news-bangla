
const bbcnews= async ()=>{
    try{
        const categories=await fetch(`https://news-api-fs.vercel.app/api/categories`)
        const json=await categories.json();

        categoryload(json.categories)
        


    }
    catch (error){
        console.error("error", error);
    
        

    }

}
bbcnews()

const categoryload=(categor)=>{
    // console.log(categor);
    const getelement=document.getElementById("category-container")
    getelement.innerHTML=""

    for(let categorry of categor){
        const div=document.createElement("div")
    div.innerHTML=` <button onclick="btn('${categorry.id}')" class="text-2xl">${categorry.title}</button>
`
getelement.appendChild(div)

    }
}
const btn= async (id)=>{
    try{
        const newsbycategory=await fetch(`https://news-api-fs.vercel.app/api/categories/${id}`)
        const newsby=await newsbycategory.json();

        categprynews(newsby.articles);
        

    }
    catch (err){
        console.error("error",err);
        

    }

}
const categprynews=(newss)=>{

    // console.log(newss);
    
     const newsdetails=document.getElementById("newsdetails")
     newsdetails.innerHTML=""

     for(let news of newss){
        const imageUrl = news.image?.srcset?.[news.image.srcset.length - 1]?.url;
        const description=news.description && news.description.length > 0
       ?news.description
        :"no discription availavail";


        //  console.log(news);
        
       const div=document.createElement("div")
        div.innerHTML=` <div class="w-[510px] space-y-3 h-[800px] space-x-2">
            <div class="h-[400px] w-full ">
                 <img class="w-full h-full object-cover" 
           src="${news.image?.srcset[0]?.url}" 
           alt="${news.image?.alt || "No image"}">
            </div>
            <h1 class="text-4xl">${news.title}</h1>
            <p class="text-2xl">${description}</p>
            <h3>${news.time}</h3>

        </div>`
        newsdetails.appendChild(div)


    }
    

}
