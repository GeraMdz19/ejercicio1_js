document.getElementById('toggleInfo').addEventListener
('click',function(){
    const infoSection = document.querySelector('.info');

    if(infoSection.classList.contains('oculto')){
        infoSection.classList.remove('oculto');
        this.textContent = 'Ocultar Información Personal';
    } else {
        infoSection.classList.add('oculto')
        this.textContent = "Mostrar Información Personal"
    }
});

const profileImage = document.getElementById("profileImage");
const uploadInput = document.getElementById("uploadPhoto");

profileImage.addEventListener("click", () => {
    uploadInput.click();
});

uploadInput.addEventListener("change", function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            profileImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});