import { Component } from '@angular/core';

@Component({
  selector: 'app-data-binding',
  imports: [],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  //string, number, boolean, Date
   courseName: string = "Angular 20";
   isActive: boolean = true;
   currentDate: Date = new Date();
   rollNo: number = 101;

   constructor() {
      console.log(this.courseName);
      this.courseName = "Angular 20 - Updated";
      console.log(this.courseName);
      // this.courseName = "123";

      setTimeout(() => {
        this.courseName = "Angular 20 - Updated After 5 Seconds";
      }, 5000);
   }

   showAlert() {
     alert("Button Clicked");
   }
}


