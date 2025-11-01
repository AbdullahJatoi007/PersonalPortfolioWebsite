# Personal Portfolio Website

A modern, responsive personal portfolio website built with HTML, CSS, JavaScript, and Firebase. Features dynamic content loading from Firestore and a contact form that saves submissions to the database.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dynamic Content**: Projects and blog posts are fetched from Firestore
- **Contact Form**: Saves form submissions to Firestore database
- **Modern UI**: Clean, professional design with smooth animations
- **Fast Loading**: Optimized for performance with efficient code
- **SEO Friendly**: Proper meta tags and semantic HTML structure

## Project Structure

```
portfolio-website/
├── index.html              # Homepage with hero, about preview, skills, featured projects
├── about.html              # Full about section with bio and experience
├── projects.html           # Dynamic projects page (fetched from Firestore)
├── blog.html               # Blog page (fetched from Firestore)
├── contact.html            # Contact form (saves to Firestore)
├── assets/
│   ├── css/
│   │   └── style.css       # Global responsive styles
│   ├── js/
│   │   ├── main.js         # Global scripts (navbar, form handling, animations)
│   │   ├── firebase.js     # Firebase configuration
│   │   └── projects.js     # Dynamic content fetching
│   └── images/             # Profile pictures and project screenshots
├── firebase.json           # Firebase hosting configuration
├── firestore.rules         # Firestore security rules
├── firestore.indexes.json  # Firestore database indexes
└── README.md               # This file
```

## Setup Instructions

### 1. Firebase Setup

1. **Create a Firebase Project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Create a project"
   - Follow the setup wizard

2. **Enable Firestore Database**:
   - In your Firebase project, go to "Firestore Database"
   - Click "Create database"
   - Choose "Start in test mode" (we'll update rules later)
   - Select a location for your database

3. **Get Firebase Configuration**:
   - Go to Project Settings (gear icon)
   - Scroll down to "Your apps"
   - Click "Web" icon to add a web app
   - Copy the Firebase configuration object

4. **Update Firebase Configuration**:
   - Open `assets/js/firebase.js`
   - Replace the placeholder configuration with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### 2. Firestore Database Setup

Create the following collections in your Firestore database:

#### Projects Collection
Create documents with these fields:
- `title` (string): Project title
- `description` (string): Project description
- `image` (string): URL to project image
- `link` (string): URL to project/demo
- `timestamp` (timestamp): When the project was added

#### Blogs Collection
Create documents with these fields:
- `title` (string): Blog post title
- `content` (string): Blog post content
- `date` (timestamp): Publication date

#### Messages Collection
This collection will be created automatically when users submit the contact form. Documents will contain:
- `name` (string): Sender's name
- `email` (string): Sender's email
- `subject` (string): Message subject
- `message` (string): Message content
- `timestamp` (string): Submission timestamp

### 3. Customize Content

1. **Update Personal Information**:
   - Replace "Your Name" with your actual name in all HTML files
   - Update social media links in the footer
   - Add your contact information in `contact.html`

2. **Add Images**:
   - Add your profile picture as `assets/images/profile.jpg`
   - Add an about image as `assets/images/about.jpg`
   - Add project screenshots to `assets/images/`
   - Create a placeholder image for projects without images

3. **Add Resume**:
   - Add your resume as `assets/documents/resume.pdf`
   - Update the download link in `about.html` if needed

4. **Customize Skills**:
   - Update the skills section in `index.html` with your actual skills
   - Modify the skill icons and descriptions as needed

### 4. Deploy to Firebase Hosting

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**:
   ```bash
   firebase login
   ```

3. **Initialize Firebase in your project**:
   ```bash
   firebase init
   ```
   - Select "Hosting" and "Firestore"
   - Choose your Firebase project
   - Set public directory to "." (current directory)
   - Configure as single-page app: Yes
   - Overwrite existing files: No

4. **Deploy**:
   ```bash
   firebase deploy
   ```

### 5. Update Firestore Rules

After deployment, update your Firestore rules in the Firebase Console:

1. Go to Firestore Database > Rules
2. Replace the default rules with the content from `firestore.rules`
3. Publish the rules

## Adding Content

### Adding Projects

1. Go to your Firestore database
2. Navigate to the "projects" collection
3. Click "Add document"
4. Fill in the required fields:
   - `title`: Your project name
   - `description`: Brief description of the project
   - `image`: URL to project screenshot
   - `link`: URL to live project or GitHub repo
   - `timestamp`: Current date/time

### Adding Blog Posts

1. Go to your Firestore database
2. Navigate to the "blogs" collection
3. Click "Add document"
4. Fill in the required fields:
   - `title`: Blog post title
   - `content`: Full blog post content
   - `date`: Publication date

## Customization

### Styling
- Modify `assets/css/style.css` to change colors, fonts, and layout
- The CSS uses CSS Grid and Flexbox for responsive design
- Color scheme can be easily changed by updating CSS variables

### Functionality
- Add new features by modifying the JavaScript files
- `main.js` contains global functionality
- `projects.js` handles dynamic content loading
- `firebase.js` contains Firebase configuration

### Pages
- Add new pages by creating HTML files and updating the navigation
- Follow the existing structure for consistency
- Update the mobile menu toggle if adding new pages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized images and efficient CSS
- Minimal JavaScript for fast loading
- Firebase CDN for global performance
- Responsive images and lazy loading

## Security

- Firestore rules prevent unauthorized access
- Contact form submissions are properly validated
- No sensitive data exposed in client-side code

## Troubleshooting

### Common Issues

1. **Firebase not loading**: Check your Firebase configuration in `firebase.js`
2. **Projects not showing**: Verify Firestore rules allow read access
3. **Contact form not working**: Check Firestore rules allow write access to messages
4. **Images not loading**: Ensure image paths are correct and files exist

### Debug Mode

Enable console logging by adding this to your JavaScript files:
```javascript
console.log('Debug mode enabled');
```

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or issues:
1. Check the troubleshooting section
2. Review Firebase documentation
3. Open an issue in the project repository

---

**Happy coding!** 🚀



