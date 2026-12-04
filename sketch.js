
let height = 600;
let width = 800;
let test;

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
  test = new ListenerCircle(100, 100, 50);
}
 
 function draw() {
   // put drawing code here
   //circle(0,0,100);
   test.draw();
 }

 function resetScreen(){
    background(100);
    imageMode(CENTER);
    image(platSkin, width/2, height/2, platSkin.width, platSkin.height);
    

 }

 function mousePressed(){
    test.onClick(mouseX, mouseY);
 }

  class ListenerCircle{

    constructor(x, y, r){
      this.x = x;
      this.y = y;
      this.r = r;

      circle(this.x, this.y, this.r);
    }

    onClick(x, y) {
      console.log("click registered");
      //d = dist(x, y, this.x, this.y);
      // if (d < this.r) {
      //   console.log("clicked on circle");
      //   //the stuff that should happen when a part of the asset w/ a memo is clicked
      // }
    }

    draw(){
      circle (this.x, this.y, this.r);
    }

    

    onHover(x, y) {
      d = dist(x, y, this.x, this.y);
      if (d < this.r) {
        //the stuff that should happen when a part of the asset w/ a memo is hovered over
        circle(x, y,r) 
        circle(x, y, r);
      }
      else {
        // hide any circle
      }
    
    }

    
  }


