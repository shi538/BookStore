
export const fetchAllItem=async()=>{
    try{
 const response=await fetch("http://localhost:3001/book");
    const items=await response.json();
    return items.map(mapServerItemToLocalItem);
    }catch(error){
        console.error("Error fetching items:", error);
        throw error; // Re-throw the error for further handling if needed
    }
   
}
const mapServerItemToLocalItem=(serveritem)=>{
    return {
        id:serveritem._id,
        name:serveritem.name,
        title:serveritem.title,
        price:serveritem.price,
        categaory:serveritem.categaory,
        image:serveritem.image
    }
}