import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OperationServiceService } from '../../../services/operation-service.service';
import { PopupManager } from 'ng6-popup-boxes';

@Component({
  selector: 'app-invoice-view',
  templateUrl: './invoice-view.component.html',
  styleUrls: ['./invoice-view.component.scss']
})
export class InvoiceViewComponent implements OnInit {

  hawbtab: any;
  total_inv: any;
  total_wt: number;
  total_ctn: number;
  rowsFilter: any;
 hawbtable = {
    branch: '-1',
    fromDate: '-1',
    toDate: '-1',
    hawbno:'-1'
  }

  constructor(public service: OperationServiceService,public router:Router,public popupManager: PopupManager) { }

  ngOnInit() {
    this.get_tab_hawb()
  }
  get_tab_hawb() {
  
    this.service.get_hawb_table(this.hawbtable).subscribe(data => {
      this.hawbtab = data;
      this.rowsFilter=this.hawbtab
      this.total_inv=this.hawbtab.length
    
      this.total_wt=0
      this.total_ctn=0
      for(var i = 0; i<this.hawbtab.length ;i++){
        this.total_ctn+=Number(this.hawbtab[i]['totalCarton'])
        this.total_wt+=Number(this.hawbtab[i]['totalWeight'])

      }
    })
  }
  view_invoice()
  {
    this.popupManager.open('Open', 'Click View or Modify?',
      {
        width: '300px',
        closeOnOverlay: false,
        animate: 'scale',
        actionButtons:
          [
            {
              text: 'View',
              buttonClasses: 'btn-ok',
              onAction: () => {
                this.router.navigate(['/sales-entry/AWB-view-and-modify'])
                return true;
              }
            },
            {
              text: 'Modify',
              buttonClasses: 'btn-cancel',
              onAction: () => {
                this.router.navigate(['/sales-entry/AWB-view-and-modify'])
                return false;
              }
            }
          ],

      });
  }
  updateFilter(event) {
    const val = event.target.value.toLowerCase();
  
    const temp = this.hawbtab.filter(function(report) {
        return report.invoiceNumber.toLowerCase().indexOf(val) !== -1 || !val;
    });
    this.rowsFilter = temp;
  }
}
