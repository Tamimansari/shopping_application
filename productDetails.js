function getData(){
    return "sample data";
}

function productDetails(id){
    if(id <= 0){
        throw new Error("Invalid product ID");
    }
    return {
        id: id,
        name: "Sample Product",
        price: 100
    };
}