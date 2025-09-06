import { Injectable, ElementRef } from '@angular/core';

export interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  animateInClass?: string;
  animateOutClass?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ScrollAnimationService {
  private observers: Map<ElementRef, IntersectionObserver> = new Map();

  constructor() {}

  observeElement(
    element: ElementRef,
    options: ScrollAnimationOptions = {}
  ): void {
    const defaultOptions: ScrollAnimationOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px',
      animateInClass: 'animate-in',
      animateOutClass: 'animate-out'
    };

    const config = { ...defaultOptions, ...options };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.remove(config.animateOutClass!);
            entry.target.classList.add(config.animateInClass!);
          } else {
            entry.target.classList.remove(config.animateInClass!);
            entry.target.classList.add(config.animateOutClass!);
          }
        });
      },
      {
        threshold: config.threshold,
        rootMargin: config.rootMargin
      }
    );

    if (element?.nativeElement) {
      observer.observe(element.nativeElement);
      this.observers.set(element, observer);
    }
  }

  observeElements(
    elements: ElementRef[],
    options: ScrollAnimationOptions = {}
  ): void {
    elements.forEach(element => {
      if (element) {
        this.observeElement(element, options);
      }
    });
  }

  unobserveElement(element: ElementRef): void {
    const observer = this.observers.get(element);
    if (observer) {
      observer.disconnect();
      this.observers.delete(element);
    }
  }

  unobserveAll(): void {
    this.observers.forEach(observer => {
      observer.disconnect();
    });
    this.observers.clear();
  }


  setupStaggeredAnimation(
    elements: ElementRef[],
    baseDelay: number = 200,
    options: ScrollAnimationOptions = {}
  ): void {
    elements.forEach((element, index) => {
      if (element?.nativeElement) {
        const delay = index * baseDelay;
        element.nativeElement.style.transitionDelay = `${delay}ms`;

        this.observeElement(element, options);
      }
    });
  }
}
