const carRental_Nav = document.querySelector(".car-rental_nav");
console.log(carRental_Nav);
const carRental_Menu_Icon = document.querySelector(".car-rental_menu-icon");
console.log(carRental_Menu_Icon);
const carRental_Times_Icon = document.querySelector(".car-rantal_times-icon");
console.log(carRental_Times_Icon);
const body = document.querySelector("body");
console.log(body);

const carRantal_Navbar_List_Item = document.querySelectorAll(".car-rantal_navbar_list_item")
console.log(carRantal_Navbar_List_Item);


function menu() {
	carRental_Nav.classList.toggle("show")
	if(carRental_Nav.classList.contains('show')){
		carRental_Times_Icon.style.display = 'block';
		carRental_Menu_Icon.style.display = 'none';
		carRental_Nav.style.visibility = "visible";
		carRental_Nav.classList.remove("hide");
    body.style.overflow = "hidden";
 }else{
		carRental_Times_Icon.style.display = 'none';
		carRental_Menu_Icon.style.display = 'block';
		carRental_Nav.style.visibility = "hidden";
 }
}


function times() {
	carRental_Nav.classList.toggle("show")
if(carRental_Nav.classList.contains('show')){
	carRental_Times_Icon.style.display = 'block';
	carRental_Menu_Icon.style.display = 'none';
	navMenu.style.visibility = "visible";
}else{
	carRental_Times_Icon.style.display = 'none';
	carRental_Menu_Icon.style.display = 'block';
	carRental_Nav.classList.add("hide");
	body.style.overflow = "auto";
}
}



carRantal_Navbar_List_Item.forEach((item) => {
	item.addEventListener("click", () => {
		carRental_Nav.classList.remove("show");
		carRental_Times_Icon.style.display = 'none';
		carRental_Menu_Icon.style.display = 'block';
		carRental_Nav.classList.add("hide");
		body.style.overflow = "auto";
	})
})


