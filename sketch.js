
let height = 600;
let width = 1000;
let skinInteractions;
let currentText = "";

let selectedLayer = "platSkin";

async function setup() {
  createCanvas(width, height);
  platBones = await loadImage("assets/platypusBone.jpg");
  platSkin =  await loadImage("assets/platSkin.png");
  // platFlesh = loadImage("assets/platFlesh.png");
  // armaBones = loadImage("assets/armaBones.png");
  // armaSkin = loadImage("assets/armaSkin.png");
  // armaFlesh = loadImage("assets/armaFlesh.png");
  //let layers = [false, true, false, false, false, false];
  //const layerNames = ["platBones", "platSkin", "platFlesh", "armaBones", "armaSkin", "armaFlesh"];
  resetScreen();
  console.log("setup complete");

  const dropdown = document.getElementById("platypusDropdown");

  dropdown.addEventListener("change", function() {
    selectedLayer = dropdown.value;
    currentText = "";
    resetScreen();
  });
  
  fin = new ListenerCircle(505, 370, 100, "fin", "Male platypus have a venomous spur on their hind legs, \n which they use for defense and to establish dominance \n during mating season.");
  beak = new ListenerCircle(730, 260, 100, "beak", "The platypus has a beak that assists with bottom feeding. \nThey scoop up insects and larvae, shellfish, and worms \nin their bill and store it in cheek pouches.");
  belly = new ListenerCircle(400, 300, 100, "belly", "Platypuses are one of the most densely furred animals on earth. \nTheir fur is waterproof and biofluorescent, meaning it glows cyan \n and green when under ultraviolet light. This may serve as camouflage \nin low lighting for UV sensitive predators.");
  skinInteractions = [belly, fin, beak];

  flipper = new ListenerCircle(450, 300, 100, "flipper", "The platypus has short legs that splay away from the body \nmaking efficient swimmers though they have a hard time walking. \nThey can swim and travel about a meter per second but use 30% more energy \nwhen walking in comparison.");
  teeth = new ListenerCircle(150, 300, 100, "teeth", "Adult platypuses lack teeth and instead have heavily keratinised food-grinding pads.\n This combined with the gravel they pick up from bottom feeding\n help them to break down food faster.");
  bones = new ListenerCircle(500, 100, 100, "bones", "The skeleton of a platypus is denser than typical mammals. \nThe bones show Osteosclerosis which helps reduce buoyancy\n and assists with swimming.");
  boneInteractions = [flipper, teeth, bones];
  selectedLayer = document.getElementById("platypusDropdown").value;
  }

 function resetScreen(){
    background(120);
    imageMode(CENTER);
    if (selectedLayer === "platSkin") {
      image(platSkin, width/2, height/2.6, width/1.2, height/1.2);
    }
    if (selectedLayer === "platBones") {
      image(platBones, width/2, height/2.6, width/1.2, height/1.2);
    }
    noStroke();
    fill(100);
    rect(0,450, width, height);
    textSize(25);
    fill(255);
    text(currentText, 30, 500);
  }

 function mouseMoved(){
    if(selectedLayer === "platSkin"){
      for (let interaction of skinInteractions) {
        interaction.onHover(mouseX, mouseY);
      }
    }
    if(selectedLayer === "platBones"){
      for (let interaction of boneInteractions) {
        interaction.onHover(mouseX, mouseY);
      }
    }
 }
 function mousePressed(){
    if(selectedLayer === "platSkin"){
      for (let interaction of skinInteractions) {
        interaction.onClick(mouseX, mouseY);
      }   
    }
    if(selectedLayer === "platBones"){
      for (let interaction of boneInteractions) {
        interaction.onClick(mouseX, mouseY);
      }
    }
 }

  class ListenerCircle{

    constructor(x, y, r, name, fact){
      this.x = x;
      this.y = y;
      this.r = r;
      this.name = name;
      this.fact = fact;
    }

    onClick(x, y) {
      //console.log("click registered");
      let d = dist(x, y, this.x, this.y);
       if (d < this.r - 20) {
         console.log("clicked on " + this.name);
         fill(255);
         currentText = "";
         resetScreen();
         currentText = this.fact;
         text(currentText, 30, 500);
       }
    }

    draw(){
      noFill();
      stroke(255, 0, 0);
      strokeWeight(4);
      circle (this.x, this.y, this.r);
    }

    onHover(x, y) {
      let d = dist(x, y, this.x, this.y);
      if (d < this.r - 20) {
        resetScreen();
        this.draw();
      }
    
    
    }

    
  }


