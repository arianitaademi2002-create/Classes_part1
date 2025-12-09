//1) Implement a class that describes a circle. It must have the following components:
//a field that stores the radius of the circle;
//get-property that returns the radius of the circle;
//set-property that sets the radius of the circle;
//get-property that returns the diameter of the circle;
//a method that calculates the area of a circle;
//a method that calculates the length of the circle.

//Demonstrate the work of properties and methods.

class Circle {
    constructor(r){
        this.radius = r;
    }

    get radiusValue(){
        return this.radius;
    }

    set radiusValue(r){
        this.radius = r;
    }

    get diameter(){
        return this.radius * 2;
    }

    getArea(){
        return Math.PI * this.radius * this.radius;
    }

    getLength() {
        return Math.PI * 2 * this.radius;
    }
    
}

const CircleA = new Circle(5);

console.log(CircleA.radiusValue);
console.log(CircleA.diameter);
console.log(CircleA.getArea());
console.log(CircleA.getLength());


//2) Implement a class that describes a stationery marker. It must have the following components:
//a field that stores the color of the marker;
//a field that stores the amount of ink in the marker (in percent);
//an input method (accepts a string and prints the text in the corresponding color; the text is displayed as long as there is ink in the marker; one non-whitespace character is 0.5% of the ink in the marker).
//Implement a class that describes a refillable marker. Inherit this class from a simple marker and add a method for refilling.

//Demonstrate the work of the written methods.

class Marker {
    constructor(color, inkamount = 50) {
        this.color = color;
        this.inkamount = inkamount;
    }

    print(text) {
        let output = "";
        
        for (let char of text) {
            if (this.inkamount <= 0) {
                console.warn("No more marker color!");
                break;
            }

            if (char !== " ") {
                this.inkamount -= 0.5;
            }

            output += char;
        }

        console.log(`%c${output}`, `color: ${this.color}`);
        console.log(`${this.inkamount.toFixed(1)}% ink left`);
    }
}

const marker1 = new Marker("red",80);

marker1.print("Hello World!");


class RefillMarker extends Marker {
    constructor(color,inkamount){
    super(color,inkamount = 100);
    }

    refill(amount){
        if(amount <= 0){
            console.warn("Refill amount!");
            return;
        }

        this.inkamount += amount;

        if(this.inkamount > 100){
        this.inkamount = 100;
        }
        console.log(`Marker refilled. Current inkamount ${this.inkamount}%`);
    }
}

const rm = new RefillMarker("red",20);
rm.print("Hello");
rm.refill(30);
rm.print("Happy birthday");


//Implement the Employee class that describes the employee and create an array of bank employees.
//Implement the EmpTable class to generate HTML code for a table with a list of bank employees. The array of employees must be passed through the constructor and get the HTML code using the getHtml () method.
//Create an object of class EmpTable and display the result of the getHtml () method.
//Set up sass compilation via webpack.

export class Employee{
    constructor(name,position,salary){
        this.name = name;
        this.position = position;
        this.salary = salary;
    }
}

export class EmpTable {
    constructor(employees) {
        this.employees = employees;
    }

    getHtml() {
        let html = '<table border="1" cellspacing="0" cellpadding="5">';
        html += '<tr><th>Name</th><th>Position</th><th>Salary</th></tr>';
        this.employees.forEach(emp => {
            html += `<tr>
                        <td>${emp.name}</td>
                        <td>${emp.position}</td>
                        <td>${emp.salary}$</td>
                     </tr>`;
        });
        html += '</table>';
        return html;
    }

}

