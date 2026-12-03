async function setup() {
  // put setup code here
  height = 400;
  width = 300;
  let canvas = createCanvas(width, height);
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
}
 
 function draw() {
   // put drawing code here
   circle(0,0,100);
 }

 function resetScreen(){
    background(100);
    imageMode(CENTER);
    image(platSkin, width/2, height/2, platSkin.width, platSkin.height);

 }

  class ListenerCircle{

    constructor(x, y, r){
      this.x = x;
      this.y = y;
      this.r = r;
    }

    onClick(x, y) {
      d = dist(x, y, this.x, this.y);
      if (d < this.r) {
        //the stuff that should happen when a part of the asset w/ a memo is clicked
      }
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


