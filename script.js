const fields = [

    ["fullName","previewName"],

    ["fatherName","previewFather"],

    ["phone","previewPhone"],

    ["email","previewEmail"],

    ["address","previewAddress"],

    ["education","previewEducation"],

    ["experience","previewExperience"],

    ["skills","previewSkills"],

    ["languages","previewLanguages"]

];



fields.forEach(function(item){


    let input = document.getElementById(item[0]);

    let preview = document.getElementById(item[1]);


    input.addEventListener("input",function(){


        preview.innerText = this.value;


    });


});




// Photo Live Preview


document.getElementById("photo").addEventListener("change",function(){


    let file = this.files[0];


    if(file){


        let reader = new FileReader();



        reader.onload = function(e){


            document.getElementById("previewImage").src = e.target.result;


        }



        reader.readAsDataURL(file);


    }


});