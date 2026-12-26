/*
 * The privacy policy, written once for both places it is read: the app's
 * Settings › Privacy & about screen (js/screens/settings.js) and privacy.html,
 * the copy hosted for the App Store's privacy-policy link. Plain data —
 * sections of paragraphs — so the two can never say different things.
 *
 * It describes what the code does, and it has to change *before* the code
 * does. Anything that would send data off the phone — sync, accounts,
 * analytics, crash reports — or Apple Health needs a new version here first,
 * and a new answer to the App Store's privacy questions ("Data Not Collected"
 * today).
 */
window.GT = window.GT || {};

(function (GT) {
  'use strict';

  GT.policy = {
    updated: 'December 24, 2026',
    publisher: 'Byrdworks',
    email: 'support.byrdworks@gmail.com',
    sections: [
      {
        title: 'The short version',
        paragraphs: [
          'Everything you log in Gym Scribe stays on your iPhone, and in your own iCloud if you switch on ' +
          'the iCloud copy. There are no accounts, servers, analytics, advertising or tracking, so we never ' +
          'receive your workouts, your body weight or anything else you enter.'
        ]
      },
      {
        title: 'What the app keeps, and where',
        paragraphs: [
          'The app stores what you give it — workouts, sets, reps and weights, notes, your exercise list ' +
          'and cycle settings, body-weight readings, and your preferences — in its own storage on your ' +
          'iPhone. Nobody else can read it, including us.',
          'Your iPhone includes the app’s data in its own backups (iCloud or your computer). Those ' +
          'backups are made and kept by Apple under your Apple account, not by us.'
        ]
      },
      {
        title: 'What we collect',
        paragraphs: [
          'Nothing. The app connects to the internet only to keep the iCloud copy, if you switch it on, ' +
          'and that goes to your own iCloud, not to us. It doesn’t use third-party analytics or ' +
          'crash-reporting services, and doesn’t show ads.'
        ]
      },
      {
        title: 'The iCloud copy',
        paragraphs: [
          'The iCloud copy is off unless you switch it on, in Settings › Data or at the end of the setup. ' +
          'Then Gym Scribe keeps a copy of all of its data — the same things a backup file holds — in the ' +
          'private storage Apple gives the app in your iCloud account, so it can be brought back if you ' +
          'delete the app or move to a new phone. It is stored by Apple under your Apple account; we can’t ' +
          'see it or reach it.',
          'iCloud keeps the latest copy and, at most, one earlier copy set aside. Switching the copy off ' +
          'leaves them in your iCloud; Settings › Data › Delete copy removes them.'
        ]
      },
      {
        title: 'Notifications',
        paragraphs: [
          'The rest timer’s notification, and the one for a hold you count down, are scheduled on your iPhone ' +
          'and name the exercise. They can appear on your lock screen; the Notifications section of the iPhone ' +
          'Settings app lets you hide previews.'
        ]
      },
      {
        title: 'Apple Health',
        paragraphs: [
          'Apple Health is off unless you switch it on in Settings › Apple Health. Then Gym Scribe saves ' +
          'each finished workout to the Health app on your iPhone — its type, when it started and ended, ' +
          'and, unless you turn it off, an estimate of the calories burned, worked out from your latest ' +
          'body weight. It never reads anything from Health.',
          'What is saved to Health is kept by Apple under your Apple account, like the rest of your Health ' +
          'data, and you can delete it in the Health app at any time. Deleting a workout in Gym Scribe ' +
          'deletes its copy in Health too.'
        ]
      },
      {
        title: 'Your month and your cycle',
        paragraphs: [
          'The summary of last month that History shows for the first week of a new one, and the review ' +
          'of a cycle when you finish it, are worked out by the app from your workouts on your iPhone. ' +
          'Where your iPhone has Apple Intelligence switched on, Apple’s language model on the device turns ' +
          'those facts into a few sentences; it runs on your iPhone, and nothing is sent to Apple or to us. ' +
          'You can turn the month’s summary off in Settings › Preferences.'
        ]
      },
      {
        title: 'Importing from a picture',
        paragraphs: [
          'When you import a workout from a screenshot or a photo, your iPhone reads the text in it itself, ' +
          'with Apple’s text recognition on the device. The picture is not uploaded or kept: only the exercise ' +
          'names and numbers you choose to add are saved, like anything else you enter. The camera is used only ' +
          'if you choose to take a photo for this.'
        ]
      },
      {
        title: 'Workouts from another app',
        paragraphs: [
          'When you choose a file exported from Strong or Hevy, Gym Scribe reads it on your iPhone and adds ' +
          'the workouts you confirm to your history. The file is not uploaded or kept. If a file will not read, ' +
          'you can email it to us: Mail opens with the file attached, and nothing is sent unless you send it. ' +
          'We use a file sent this way only to answer you and to get the import reading it.'
        ]
      },
      {
        title: 'Sharing',
        paragraphs: [
          'Sharing an exercise or a routine makes a link with it written inside the link itself, after the “#”, ' +
          'or a picture of it. Nothing is sent to us: you choose where the link or picture goes, and it is then ' +
          'up to whoever receives it. The link opens a page on our support site that hands it to Gym Scribe; ' +
          'browsers never send the part after the “#” to a website, so that page never receives it either.'
        ]
      },
      {
        title: 'Exports and restores',
        paragraphs: [
          'If you export a backup, the file contains all of your data, including body weight and notes. ' +
          'Where it goes is up to you — we don’t receive a copy.'
        ]
      },
      {
        title: 'Deleting your data',
        paragraphs: [
          'Settings › Data › Erase all data removes all of your data from the app, including its backup ' +
          'copies on your iPhone. Deleting the app does the same. Backups you exported, and your ' +
          'iPhone’s own backups, are not affected, and neither is the iCloud copy, which Settings › Data › ' +
          'Delete copy removes. Workouts you saved to Apple Health stay there until you ' +
          'delete them in the Health app.'
        ]
      },
      {
        title: 'Health information',
        paragraphs: [
          'Body weight and training history are personal. They’re never sold, shared, or used for ' +
          'advertising — they never leave your phone to begin with, except into your own iCloud if you ' +
          'switch on the iCloud copy. Gym Scribe is not a medical device, ' +
          'and its next-weight suggestions and calorie estimates are not medical advice.'
        ]
      },
      {
        title: 'Children',
        paragraphs: [
          'Gym Scribe isn’t directed at children under 13, and it doesn’t collect personal ' +
          'information from anyone.'
        ]
      },
      {
        title: 'Changes',
        paragraphs: [
          'If this policy changes, the new version will be posted here and in the app before the change ' +
          'takes effect. If Gym Scribe ever starts collecting anything — crash reports, for example — ' +
          'this policy will say so first.'
        ]
      },
      {
        title: 'Contact',
        paragraphs: [
          'Questions about this policy or the app: support.byrdworks@gmail.com. Gym Scribe is published ' +
          'by Byrdworks.'
        ]
      }
    ]
  };
})(window.GT);
