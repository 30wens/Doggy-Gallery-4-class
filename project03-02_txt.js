let captions = new Array(14);
captions[0]="Golden Retriever - America's favorite family companion";
captions[1]="German Shepherd - Loyal guardian and working dog";
captions[2]="Labrador Retriever - Energetic water-loving breed"; 
captions[3]="Border Collie - Intelligent herding specialist"; 
captions[4]="Bulldog - Gentle giant with wrinkled charm"; 
captions[5]="Beagle - Small hound with big personality";
captions[6]="Poodle - Elegant and hypoallergenic companion";
captions[7]="Rottweiler - Strong protector with loyal heart";
captions[8]="Yorkshire Terrier - Tiny dog with fearless spirit";
captions[9]="Dachshund - Long and low sausage dog";
captions[10]="Siberian Husky - Arctic athlete built for endurance";
captions[11]="Boxer - Playful athlete with boundless energy";
captions[12]="Great Dane - Gentle giant of the dog world";
captions[13]="Chihuahua - Smallest breed with largest attitude";

function createGallery() {
    let gallery = document.getElementById("gallery");
    
    for (let i = 0; i < captions.length; i++) {
        let figure = document.createElement("figure");
        
        let img = document.createElement("img");
        img.src = "slide" + i + ".jpg";
        img.alt = captions[i];

        let figcaption = document.createElement("figcaption");
        figcaption.textContent = captions[i];
        
        figure.appendChild(img);
        figure.appendChild(figcaption);
        
        gallery.appendChild(figure);
    }
}

window.addEventListener("load", createGallery);