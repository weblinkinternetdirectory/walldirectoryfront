import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-facebook-chat',
  template: `
    <div id="fb-root"></div>
    <div class="fb-customerchat"
      attribution="setup_tool"
      page_id="875235052554772"
      greeting_dialog_display="fade">
    </div>
  `
})
export class FacebookChatComponent implements OnInit {
  ngOnInit() {
    // This is optional: You can use the Facebook SDK API to customize the behavior of the Customer Chat plugin.
    // For example, you can use FB.Event.subscribe to listen to events.
  }
}