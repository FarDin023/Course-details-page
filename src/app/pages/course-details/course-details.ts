import { Component } from '@angular/core';
import { NgFor, SlicePipe } from '@angular/common';

@Component({
  selector: 'app-course-details',
  imports: [NgFor, SlicePipe],
  templateUrl: './course-details.html',
  styleUrl: './course-details.scss',
})
export class CourseDetails {
  showAllModules = false;
  moduleOpen = [false, false, false, false, false, false];
  showVideoAllBox = false;
  playlistInfoOpen = true;
  currentVideoIndex = 0;
  faqOpen = [false, false, false, false];
  paymentOpen = [false, false];

  videos = [
    { id: 1, title: '01. Introduction to HTML', duration: '৭ মিনিট', type: 'প্রি রেকর্ডেড' },
    {
      id: 2,
      title: '02. HTML Structure and Basic Tags',
      duration: '১১ মিনিট',
      type: 'প্রি রেকর্ডেড',
    },
    {
      id: 3,
      title: '03. Headings and Paragraphs in HTML',
      duration: '২ মিনিট',
      type: 'প্রি রেকর্ডেড',
    },
    { id: 4, title: '04. HTML Links (Anchor Tags)', duration: '১১ মিনিট', type: 'প্রি রেকর্ডেড' },
    {
      id: 5,
      title: '05. HTML Images and Image Attributes',
      duration: '৬ মিনিট',
      type: 'প্রি রেকর্ডেড',
    },
    {
      id: 6,
      title: '06. Lists in HTML (Ordered and Unordered Lists)',
      duration: '৯ মিনিট',
      type: 'প্রি রেকর্ডেড',
    },
    {
      id: 7,
      title: '07. HTML Tables (Rows, Columns, and Cells)',
      duration: '৭ মিনিট',
      type: 'প্রি রেকর্ডেড',
    },
    {
      id: 8,
      title: '08. HTML Forms and Input Elements',
      duration: '১৫ মিনিট',
      type: 'প্রি রেকর্ডেড',
    },
    { id: 9, title: '09. HTML Semantic Tags', duration: '৮ মিনিট', type: 'প্রি রেকর্ডেড' },
    { id: 10, title: '10. HTML Audio and Video Tags', duration: '১০ মিনিট', type: 'প্রি রেকর্ডেড' },
    { id: 11, title: '11. HTML5 New Features', duration: '১২ মিনিট', type: 'প্রি রেকর্ডেড' },
  ];

  softwareApps = [
    { name: 'AutoCAD', src: '/images/teacher.webp' },
    { name: 'ETABS', src: '/images/excel.webp' },
    { name: 'SAFE', src: '/images/teacher.webp' },
    { name: 'Excel', src: '/images/excel.webp' },
    { name: 'Revit', src: '/images/excel.webp' },
  ];

  softwareVisibleCount = 4;
  currentSoftwareIndex = 0;

  get currentVideo() {
    return this.videos[this.currentVideoIndex];
  }

  toggleModules() {
    this.showAllModules = !this.showAllModules;
  }

  toggleModule(index: number) {
    this.moduleOpen[index] = !this.moduleOpen[index];
  }

  nextSoftware() {
    if (this.currentSoftwareIndex + this.softwareVisibleCount < this.softwareApps.length) {
      this.currentSoftwareIndex++;
    }
  }

  prevSoftware() {
    if (this.currentSoftwareIndex > 0) {
      this.currentSoftwareIndex--;
    }
  }

  toggleVideoAllBox() {
    this.showVideoAllBox = !this.showVideoAllBox;
  }

  togglePlaylistInfo() {
    this.playlistInfoOpen = !this.playlistInfoOpen;
  }

  selectVideo(index: number) {
    this.currentVideoIndex = index;
  }

  nextVideo() {
    if (this.currentVideoIndex < this.videos.length - 1) {
      this.currentVideoIndex++;
    }
  }

  prevVideo() {
    if (this.currentVideoIndex > 0) {
      this.currentVideoIndex--;
    }
  }

  toggleFaq(index: number) {
    this.faqOpen[index] = !this.faqOpen[index];
  }

  togglePayment(index: number) {
    this.paymentOpen[index] = !this.paymentOpen[index];
  }
}
