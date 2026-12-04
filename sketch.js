
let height = 600;
let width = 800;
let skinInteractions;
let currentText = "";


async function setup() {
  // put setup code here
  
  createCanvas(width, height);
  //platBones = await loadImage("assets/platBones.png");
  platSkin =  await loadImage("assets/platSkin.png");
  // platFlesh = loadImage("assets/platFlesh.png");
  // armaBones = loadImage("assets/armaBones.png");
  // armaSkin = loadImage("assets/armaSkin.png");
  // armaFlesh = loadImage("assets/armaFlesh.png");
  //let layers = [false, true, false, false, false, false];
  //const layerNames = ["platBones", "platSkin", "platFlesh", "armaBones", "armaSkin", "armaFlesh"];
  resetScreen();
  console.log("setup complete");
  
  fin = new ListenerCircle(550, 250, 100, "fin", "Male platypus have a venomous spur on their hind legs, \n which they use for defense and to establish dominance \n during mating season.");
  beak = new ListenerCircle(250, 350, 100, "beak", "smile");
  belly = new ListenerCircle(400, 300, 100, "belly", "soft");
  skinInteractions = [belly, fin, beak];
}
 
 function draw() {
   
    

 }

 function resetScreen(){
    background(100);
    imageMode(CENTER);
    image(platSkin, width/2, height/2, width, height);
    noStroke();
    fill(100);
    rect(0,500, width, height);
    textSize(25);
    fill(255);
    text(currentText, 30, 530);
    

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

      circle(this.x, this.y, this.r);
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
         text(currentText, 30, 530);
         

         //the stuff that should happen when a part of the asset w/ a memo is clicked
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
        //the stuff that should happen when a part of the asset w/ a memo is hovered over
        this.draw();
      }
    
    
    }

    
  }


