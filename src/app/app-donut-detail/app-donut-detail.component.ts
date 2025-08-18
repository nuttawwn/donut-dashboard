import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, Output, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-app-donut-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app-donut-detail.component.html',
  styleUrl: './app-donut-detail.component.scss'
})
export class AppDonutDetailComponent {

@Input() total?: number = 0;
  @Input() totalup?: number;
  @Input() slices: any;
  @Input() document: any;
  model: any
  /* View Child */
  @Output() total_filter_project = new EventEmitter<any>();
  @ViewChildren('[data-id]') sliceRefs!: QueryList<ElementRef>;
  /* SERVICE UP */
  public donutServiceUp: DonutSlices = new DonutSlices();
  /* DONUT SLICE */
  public donutSlices: DonutSlices[] = new Array();
  constructor(
    private cdr: ChangeDetectorRef
  ) { }
  /* Cal  SLICE */
  limitSize: number = 12;
  usefull: number = 0;
  colors = ['#9DB690', '#BDCCB5', '#E3EB90', '#F3ED7D', '#F8F395', '#FFFFD8', '#bfbfbf', '#FFFFD8', '#FFFFD8', '#FFFFD8', '#FFFFD8', '#FFFFD8'];
  ngOnInit() {
  }
  onButtonClick() {
    // Some logic that updates component state
    this.cdr.detectChanges();
  }
  clickfilter() {
  }
  totalFilter(data: any) {
    if (data.incident != undefined) {
      if (data.incident.status == 'Filter') {
        this.model = {
          baNumber: "",
          status: "",
          baNumberArray: data.incident.baNumber
        }
      } else {
        this.model = {
          baNumber: data.incident.baNumber,
          status: data.incident.status
        }
      }
    } else {
      this.model = {
        baNumber: "",
        status: ""
      }
    }
    this.total_filter_project.emit(this.model);
    // this.ServiceInfoServ.setProjectFilter('', '');
  }
  ngOnChanges() {
    this.donutSlices = [];
    let angleSum = 0;
    let total = this.total || 1;
    this.donutSlices = [];
    let sumuseful = 0;
    if (this.slices !== undefined) {
      for (let x in this.slices as Number[]) {
        this.addDonutSlices(
          new DonutSlices(
            this.slices[x],
            Number(x) + 1,
            this.total,
            angleSum,
            this.slices.length,
            sumuseful,
            this.limitSize)
        );
        let size = (this.slices[x].active / total) * 360
        if (size < this.limitSize && this.slices[x].active != 0) {
          sumuseful += this.limitSize;
          this.usefull += this.limitSize
          size = this.limitSize;
        }
        angleSum += this.slices[x].active;
      }
    }
    if (this.total !== undefined && this.totalup !== undefined) {
      let totalBranchUp = ((this.total as number) - this.totalup) as number;
      this.donutServiceUp = new DonutSlices(
        this.totalup as number,
        -1,
        this.total as number,
        totalBranchUp,
      );
    }
  }
  private addDonutSlices(DonutSlices: DonutSlices) {
    if (this.donutSlices.length > 0) {
      this.donutSlices.push(DonutSlices);
    } else {
      this.donutSlices = [DonutSlices];
    }
  }
}

class DonutSlices {
  private length: number;
  private index: number;
  private sumuseful: number = 0;
  private limitSize: number = 10
  private totalSite: number;
  private incident: any;
  private angleStart: number;
  private donutPolygon: DonutPolygon;
  private sliceClass: string;
  private totalLabel: {
    labelLeft: string;
    labelRight: string;
    marginTop: string;
  };  /* Define Total Service Up Label Properties */
  private labelHeight: number = 62;
  private labelLineBoxHeight: number = 26;
  private totalServiceUpChangeBreakLine = 0.3;
  constructor(
    incident?: number,
    sliceNo?: number,
    totalSite?: number,
    angleStart?: number,
    length?: number,
    sumuseful?: number,
    limitSize?: number,
  ) {
    this.limitSize = limitSize || 10;
    this.index = sliceNo || 0;
    this.length = length || 0;
    this.sumuseful = sumuseful || 0;
    this.incident = incident || 0;
    this.totalSite = totalSite || 40;
    this.angleStart = angleStart || 0;
    this.donutPolygon = new DonutPolygon(this.convertToAngle());
    this.sliceClass = 'slice' + sliceNo || 'slice0';
    this.totalLabel = this.labelLineCal();
  }
  private convertToAngle() {
    let start = (this.angleStart / this.totalSite) * 360
    let size = (this.incident.active / this.totalSite) * 360
    start = start += this.sumuseful;
    if (size < this.limitSize && this.incident.active != 0) {
      size = this.limitSize;
    }
    if (this.index == this.length) {
      size = 360
      // size = 360 - this.angleStart; - this.sumuseful
    }
    if (this.index == -1 && this.incident != this.totalSite) {
      start = start < 5 ? this.limitSize : start
    }
    return {
      start: start,
      size: size
    };
  }
  private labelLineCal() {
    let centerDonut = this.donutPolygon.getDonutWidth() / 2;
    let increaseTop = 0;
    if (this.incident.active < this.totalSite * this.totalServiceUpChangeBreakLine) {
      let getY = this.donutPolygon.getY() - 10;
      increaseTop = (1 - (getY > -5 ? getY : -5) / 50) * (centerDonut - 10);
    }
    let totalLabelLeft =
      centerDonut - increaseTop - (this.labelHeight - this.labelLineBoxHeight);
    let totalLabelRight = centerDonut - increaseTop;
    let totalMarginTop = 0;
    if (totalLabelLeft < 0) {
      totalMarginTop = Math.abs(totalLabelLeft);
      totalLabelLeft = 0;
    }
    return {
      labelLeft: totalLabelLeft + 'px',
      labelRight: totalLabelRight + 'px',
      marginTop: totalMarginTop + 'px',
    };
  }
  public getClass() {
    return this.sliceClass;
  }
  public getIncident() {
    return this.incident.active;
  }
  public getPolygon() {
    return this.donutPolygon.getPolygon();
  }
  public getPosition() {
    return this.donutPolygon.getLabelPosition();
  }
  public getTotal() {
    return this.totalLabel;
  }
}
class DonutPolygon {
  /* SERVICE UP */
  private angle: number;
  /* Donut Properties */
  private radius: number = 50;
  private centerX: number = 50;
  private centerY: number = -50;
  private radians: number;
  private x: number;
  private y: number;
  /* Donut Label Properties */
  private radiansLabel: number;
  private labelX: number;
  private labelY: number;
  /* Width */
  private donutWidth: number = 206;
  private sliceWidth: number = 20;
  private labelWidth: number = 20;
  private labelHeight: number = 20;
  constructor(angle: { start: number; size: number }) {
    this.angle = angle.start;
    // Convert angle from degrees to radians
    this.radians = (this.convertClockAngle(angle.start) * Math.PI) / 180;
    let angleLabel = angle.start + angle.size / 2;
    if (angle.size > 250) {
      angleLabel = (angle.start + angle.size) / 2;
    }
    this.radiansLabel = (this.convertClockAngle(angleLabel) * Math.PI) / 180;
    // get X,Y
    this.x = this.centerX + this.radius * Math.cos(this.radians);
    this.y = Math.abs(this.centerY + this.radius * Math.sin(this.radians));
    this.labelX = this.centerX + this.radius * Math.cos(this.radiansLabel);
    this.labelY = Math.abs(
      this.centerY + this.radius * Math.sin(this.radiansLabel)
    );
    /* Label Position Tuning */
    let tuneAngle90 =
      angleLabel % 90 == 0 && angleLabel != 0 ? 90 : angleLabel % 90;
    let tune50ofLabelHeight = (this.sliceWidth / this.donutWidth) * 50;
    let tuneIncrease = (tuneAngle90 / 90) * tune50ofLabelHeight;
    let tuneDecrease = ((90 - tuneAngle90) / 90) * tune50ofLabelHeight;
    let tuneCenterX = this.labelWidth / 2 / (this.donutWidth / 100);
    let tuneCenterY = this.labelHeight / 2 / (this.donutWidth / 100);
    if (angleLabel <= 90) {
      this.labelX -= tuneIncrease + tuneCenterX - 1;
      this.labelY -= tuneIncrease;
    } else if (angleLabel > 90 && angleLabel <= 180) {
      this.labelX -= tuneDecrease + tuneCenterX + 2;
      this.labelY -= tuneIncrease + tuneCenterY;
    } else if (angleLabel > 180 && angleLabel <= 270) {
      this.labelX -= tuneDecrease + 3;
      this.labelY -= tuneDecrease + tuneCenterY;
    } else {
      this.labelX -= tuneIncrease + 3;
      this.labelY -= tuneDecrease;
    }
  }
  public getY() {
    return this.y;
  }
  public getDonutWidth() {
    return this.donutWidth;
  }
  public getLabelPosition() {
    return [this.labelX + '%', this.labelY + '%'];
  }
  public getPolygon() {
    let polygon: string;
    /* Static Point */
    polygon = '50% 50%, 50% 0, 0 0';
    /* Set Point as Angle */
    if (this.angle < 90) {
      polygon +=
        ',0 100%, 100% 100%, 100% 0, ' +
        this.getPercent('x') +
        ' ' +
        this.getPercent('y');
    } else if (this.angle < 180 && this.angle >= 90) {
      polygon +=
        ',0 100%, 100% 100%, ' +
        this.getPercent('x') +
        ' ' +
        this.getPercent('y');
    } else if (this.angle < 270 && this.angle >= 180) {
      polygon +=
        ',0 100%, ' + this.getPercent('x') + ' ' + this.getPercent('y');
    } else {
      polygon += ', ' + this.getPercent('x') + ' ' + this.getPercent('y');
    }
    return 'polygon(' + polygon + ')';
  }
  private getPercent(position: string) {
    let percent: number = 0;
    switch (position) {
      case 'x':
        percent = this.x;
        break;
      case 'y':
        percent = this.y;
        break;
    }
    return percent === 0 ? '0' : Math.round(percent) + '%';
  }
  private convertClockAngle(angle: number) {
    let result = 90 - angle;
    if (result < 0) {
      result += 360;
    }
    return result;
  }
}