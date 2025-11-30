class car{
  #brand;
  #model;
  speed = 0;
  isTrunkOpen = false;
  
  constructor(carDetails){
    this.#model = carDetails.model;
    this.#brand = carDetails.brand;
    this.isTunkOpen = carDetails.isTunkOpen;
  }
  displayInfo(){
    const trunkStatus = this.isTrunkOpen ? 'open' : 'close';
    console.log(`${this.#brand} ${this.#model}, speed: ${this.speed} km/h, Trunk:${trunkStatus} `);
  }

  openTrunk(){
    if(this.speed === 0){
       this.isTrunkOpen = true;
    }
  }
  closeTrunk(){
    this.isTrunkOpen = false;
  }

  go(){
    if(!this.isTrunkOpen){
      this.speed+=5;
    }
  if(this.speed>200){
    this.speed = 200;
  }
  }
  brake(){
    this.speed-=5;
    if(this.speed<0){
      this.speed = 0;
    }
  }

}

let a = new car({
  brand: 'Toyota',
  model: 'Corolla',
});

let b = new car({
  brand: 'Testa',
  model: 'Model 3',
});


a.openTrunk();

b.openTrunk();


class RaceCar extends car{
  acceleration;

  constructor(carDetails){
    super(carDetails);
    this.acceleration = carDetails.acceleration;
  }

  go(){
    this.speed+=this.acceleration;
    if(this.speed > 300){
      this.speed = 300;
    } 
  }

  openTrunk(){
    console.log('Race car doesnot have trunk');
  }
  closeTrunk(){
    console.log('Race car doesnot have trunk');
  }
}

const c = new RaceCar({
  brand : 'Mclaren',
  model : 'F1',
  acceleration: 20
});

c.displayInfo();

c.go();
c.go();
c.displayInfo();
c.openTrunk();
c.brake();
c.displayInfo();
