function hitungcalculator(){
    
    try{
        let angkapertama = document.getElementById('angkapertamaa').value 
        angkapertama= parseInt(angkapertama)
        console.log(angkapertama)
        let angkakedua= document.getElementById('angkakedua').value
        angkakedua= parseInt(angkakedua)
        console.log(angkakedua)
        let operasikalkulator= document.getElementById('operasi').value
        console.log(operasikalkulator)
        let hasil 
        if (operasikalkulator=="+"){
            hasil= angkapertama + angkakedua
            console.log(hasil)
        }   else if (operasikalkulator=="-"){
            hasil= angkakedua - angkapertama
            console.log(hasil)
        } else if (operasikalkulator=='x'){
            hasil= angkapertama * angkakedua
            console.log(hasil)
        } else if (operasikalkulator==':'){
            hasil= angkapertama/angkakedua
            console.log(hasil)
        }

        if (isNaN(hasil)){
            throw new Error ("jangan masukkan huruf di input kalkulator")
            
        }
        let hasilkalkulasi =document.getElementById('hasil')
        hasilkalkulasi.innerText = hasil
    } catch (err){
        alert("error: "+ err.message)
    } finally {
        console.log('selesai')
    }
    
}
