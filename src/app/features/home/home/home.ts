import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private _router = inject(Router);
  public form!: FormGroup;

  ngOnInit(): void {
    this.form = new FormGroup({
      pnr: new FormControl('', []),
      email: new FormControl('', []),
    });
  }

  onSubmit() {
    if (this.form.valid) {
      // console.log(this.form.getRawValue());
      const { pnr } = this.form.getRawValue();
      this._router.parseUrl(`/booking/${pnr}`);
    }
  }
}
