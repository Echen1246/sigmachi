
1. Install dependencies:
```bash
npm install
```

2. Add your images to the `public/images/` folder (see Images section below)

3. Start the server:
```bash
npm start
```

4. Open your browser to: `http://localhost:3000`

## Pages

- **Home (index.html)** - Hero section with preview sections for About, Team, and Donate (each with banner images)
- **About (about.html)** - Mission, history, values, and statistics
- **Team (team.html)** - Full executive board with Sigma Chi positions
- **Experience (experience.html)** - Activities list and 4x4 photo gallery
- **Donate (donate.html)** - Information about supporting the chapter
- **Contact (contact.html)** - Contact form (Tiger CM style)

## Required Images

Place these images in `public/images/`:

### Essential:
- `sig-chi.png` - Favicon (browser tab icon)
- `Sigma_Chi_Crest.png` - Navbar logo (70px height)

### Home Page Banners:
- `about-banner.jpg` - About section banner (1200x400px recommended)
- `team-banner.jpg` - Team section banner (1200x400px recommended)
- `donate-banner.jpg` - Donate section banner (1200x400px recommended)

### Team Members:
- `member1.jpg` through `member8.jpg` - Executive board photos

### Experience Page:
- `experience-banner.jpg` - Main banner (1920x1080px recommended)
- `gallery1.jpg` through `gallery16.jpg` - Photo gallery images (square format)

## Customization

### Update Content
Edit the respective HTML files:
- `index.html` - Home page sections and previews
- `about.html` - Mission statement, history, statistics
- `team.html` - Executive board members
- `experience.html` - Activities list and gallery
- `donate.html` - Donation information
- `contact.html` - Form fields and contact details

### Update Styling
Edit `public/css/style.css`:
- Colors (CSS variables at the top)
- Logo size (currently 70px)
- Fonts and typography (Proxima Nova, 18px base)
- Banner dimensions
- Gallery grid layout

### Update Functionality
Edit `public/js/main.js`:
- Animation effects
- Form submission handling
- Intersection observers

## Color Scheme

Light blue and yellow theme:
- **Primary Blue**: #6BA3D0 (Light blue)
- **Accent Yellow**: #F7DC6F (Light yellow)
- **Accent Blue**: #85C1E9 (Lighter blue)
- **Background Light**: #EBF5FB (Very light blue)
- **Background Gold**: #FEF9E7 (Very light yellow)
- **Text Primary**: #2C3E50 (Dark gray)
- **Text Secondary**: #7F8C8D (Medium gray)

## Typography

- **Font**: Proxima Nova (via Adobe Fonts)
- **Base Size**: 18px
- **Weight**: 400 (normal)
- **Line Height**: 1.6

## Executive Positions

Sigma Chi officer titles used:
- **Consul** - President
- **Pro Consul** - Vice President
- **Quaestor** - Treasurer
- **Annotator** - Secretary
- **Magister** - Pledge Educator
- **Kustos** - Risk Manager
- **Tribune** - Standards & Conduct
- **House Manager** - Chapter House

## Experience Page Structure

1. **Banner** - Full-width image with title overlay
2. **Activities List** - 2-column grid of 8 activities
3. **Photo Gallery** - 4x4 grid (16 photos total)

## Contact Form Fields

- First Name (required)
- Last Name (required)
- Email (required)
- Phone Number
- Expected Graduation Year
- Message (required, textarea)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
