import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-testing',
  templateUrl: './testing.component.html',
  styleUrls: ['./testing.component.scss']
})
export class TestingComponent implements OnInit {

  isShow: boolean;
  isShoww: boolean;

  constructor() { }

  ngOnInit(): void {
  }
  toggleStatus() {
    this.isShow = true;
    this.isShoww = false;
  }
  toggleStatuss(){
    this.isShoww = true;
    this.isShow = false;
  }

}
