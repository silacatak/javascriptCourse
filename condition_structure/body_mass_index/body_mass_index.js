function body_mass_index(){
    var height = document.getElementById("height").value;
    var weight = document.getElementById("weight").value;

    var index = weight / ((height/100) * (height/100));

    new_index = index.toFixed(2);

     if (new_index < 18,5){
        alert("Zayıf"+ " " + new_index );
     }
     else if (new_index < 24.9){
        alert("Normal"+ " " + new_index);
    }
    else if (new_index < 29.9){
        alert("Kilolu"+ " " + new_index);
    }
    else if (new_index < 40){
        alert("Obez"+ " " + new_index);
    }
    else{
        alert("İleri derece obez");
    }
}