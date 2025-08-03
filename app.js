function searchCountry(){
    let name = document.getElementById("searchText").value;
    fetch(⁠`https://restcountries.com/v3.1/name/${name}`⁠).then(res=>res.json()).then(data=>{
        let enName = data[0].name.official;
        let capital = data[0].capital[0];
        let flag = data[0].flags.png;     

        document.getElementById("root").innerHTML=`
            <img src="${flag}" alt="">
            <h2>${enName}</h2>
            <p>${capital}</p>
        `
    
    console.log(enName);
})


}