import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-prompt-input',
  templateUrl: './prompt-input.component.html'
})
export class PromptInputComponent {
  prompt = '';
  result: any;

  constructor(private apiService: ApiService) {}

  generate() {
    this.apiService.generateStory(this.prompt, 'hi').subscribe(res => {
      this.result = res.story;
    });
  }
}
