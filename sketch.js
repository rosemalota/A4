
let height = 600;
let width = 1000;
let skinInteractions;
let currentText = "";


async function setup() {
  // put setup code here
  
  createCanvas(width, height);
<<<<<<< HEAD
  platBones = await loadImage("assets/platypusBone.png");
  platSkin =  await loadImage("assets/Platypus.png");
  // platFlesh = loadImage("assets/platFlesh.png");
  // armaBones = loadImage("assets/armaBones.png");
  // armaSkin = loadImage("assets/armaSkin.png");
  // armaFlesh = loadImage("assets/armaFlesh.png");
  //let layers = [false, true, false, false, false, false];
  //const layerNames = ["platBones", "platSkin", "platFlesh", "armaBones", "armaSkin", "armaFlesh"];
=======
  //platBones = await loadImage("assets/platBones.png");
  platSkin =  await loadImage("assets/platSkin.png");
>>>>>>> 0b7c4b2d6fe753c860f0ca24885eecf5a0a4d1b9
  resetScreen();
  console.log("setup complete");
  
  fin = new ListenerCircle(505, 370, 100, "fin", "Male platypus have a venomous spur on their hind legs, \n which they use for defense and to establish dominance \n during mating season.");
  beak = new ListenerCircle(730, 260, 100, "beak", "The platypus has a beak that assists with bottom feeding. \nThey scoop up insects and larvae, shellfish, and worms \nin their bill and store it in cheek pouches.");
  belly = new ListenerCircle(400, 300, 100, "belly", "Platypuses are one of the most densely furred animals on earth. \nTheir fur is waterproof and biofluorescent, meaning it glows cyan \n and green when under ultraviolet light. This may serve as camouflage \nin low lighting for UV sensitive predators.");
  skinInteractions = [belly, fin, beak];

  const image = index.document.getElementById("platypusDropdown").value;
  debug.log(image);
  }


 function resetScreen(){
    background(120);
    imageMode(CENTER);
    if (image === "platSkin") {
      image(platSkin, width/2, height/2.6, width/1.2, height/1.2); 
      debug.log("skin")
    }
    if (image === "platBones") {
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
    for (let interaction of skinInteractions) {
      interaction.onHover(mouseX, mouseY);
    }
  }

 function mousePressed(){
    for (let interaction of skinInteractions) {
      interaction.onClick(mouseX, mouseY);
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


