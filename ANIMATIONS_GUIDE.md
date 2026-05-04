# Animation Guide - Vaktel/Valkel Website

## Overview

A comprehensive animation system has been added to your website to enhance user experience and engagement. The animations include:

- **Fade-in effects** - Elements fade into view
- **Slide animations** - Elements slide in from different directions
- **Zoom/Scale effects** - Elements grow or shrink smoothly
- **Bounce & pulse** - Attention-grabbing subtle animations
- **Scroll-triggered animations** - Elements animate as they come into view
- **Hover effects** - Interactive animations on user interaction
- **Smooth transitions** - Professional timing and easing

## Files Added

1. **assets/css/animations.css** - All animation keyframes and utility classes
2. **assets/js/animations.js** - JavaScript to handle scroll-triggered and interactive animations

## How Animations Work

### Automatic Animations

The JavaScript file automatically applies animations to common elements on your site:

- **Cards & Boxes** - Fade in with slight upward movement
- **Buttons** - Lift up on hover with shadow effect
- **Headings** - Fade in from top on page load
- **Paragraphs** - Fade in as they scroll into view
- **Images** - Fade in when visible
- **Icons** - Scale and rotate on hover
- **Form inputs** - Glow effect on focus

### Manual Animation Classes

You can manually apply animations by adding CSS classes to any HTML element:

#### Fade Animations
```html
<div class="animate-fade">Content fades in</div>
<div class="animate-fade-down">Fades in from top</div>
<div class="animate-fade-up">Fades in from bottom</div>
<div class="animate-fade-left">Fades in from left</div>
<div class="animate-fade-right">Fades in from right</div>
```

#### Slide Animations
```html
<div class="animate-slide-left">Slides in from left</div>
<div class="animate-slide-right">Slides in from right</div>
<div class="animate-slide-up">Slides in from bottom</div>
<div class="animate-slide-down">Slides in from top</div>
```

#### Zoom/Scale Animations
```html
<div class="animate-zoom">Zooms in smoothly</div>
<div class="animate-zoom-up">Zooms in while moving up</div>
```

#### Bounce & Pulse
```html
<div class="animate-bounce">Bounces up and down</div>
<div class="animate-pulse">Fades in and out gently</div>
<div class="animate-pulse-scale">Pulses while scaling</div>
```

#### Rotation
```html
<div class="animate-spin">Continuous rotation</div>
<div class="animate-rotate-in">Rotates in</div>
```

#### Flip Animations
```html
<div class="animate-flip-x">Flips horizontally</div>
<div class="animate-flip-y">Flips vertically</div>
```

#### Glow Effects
```html
<div class="animate-glow">Glows with pulsing effect</div>
<h1 class="animate-glow-text">Glowing text</h1>
```

#### Wave Animation
```html
<div class="animate-wave">Waves up and down</div>
```

#### Swing Animation
```html
<div class="animate-swing">Swings side to side</div>
```

### Scroll-Triggered Animations

The JavaScript automatically detects when elements scroll into view and animates them. To use this feature, add the `scroll-animate` class to any element:

```html
<div class="scroll-animate">This fades in when scrolled into view</div>
```

### Staggered Animations

For lists and multiple items, use the `stagger-item` class to have items animate in sequence with delays:

```html
<ul>
  <li class="stagger-item">Item 1 - animates first</li>
  <li class="stagger-item">Item 2 - animates second</li>
  <li class="stagger-item">Item 3 - animates third</li>
</ul>
```

### Interactive Element Animations

#### Buttons
```html
<button class="btn universal-btn btn-animate">Hover for effect</button>
<button class="btn universal-btn btn-pulse">Pulsing button</button>
```

#### Cards
```html
<div class="card card-hover">Lifts on hover</div>
<div class="card-animate">Animated card entrance</div>
```

#### Icons
```html
<i class="fa fa-phone icon-animate"></i> <!-- Scales and rotates on hover -->
<i class="fa fa-spinner icon-spin"></i>   <!-- Continuous rotation -->
<i class="fa fa-star icon-bounce"></i>    <!-- Bounces -->
<i class="fa fa-heart icon-pulse"></i>    <!-- Pulses -->
```

#### Links
```html
<a href="#" class="animated-link">Underline animates on hover</a>
```

#### Form Inputs
```html
<input type="text" class="form-control-animate" placeholder="Glows on focus">
<textarea class="form-control-animate"></textarea>
<select class="form-control-animate">...</select>
```

## Advanced Usage

### Using the AnimationUtils API

The JavaScript exports a utility object for manual control:

```javascript
// Apply animation to elements
AnimationUtils.applyAnimation('.my-class', 'animate-fade');

// Remove animation
AnimationUtils.removeAnimation('.my-class', 'animate-fade');

// Trigger animation once
AnimationUtils.triggerAnimation('.my-element', 'animate-bounce', 1000);
```

### Customizing Animation Speed

You can override animation durations by adding inline styles or custom CSS:

```html
<div class="animate-fade" style="animation-duration: 1.5s;">Slower fade</div>
```

Or in CSS:
```css
.my-element.animate-fade {
  animation-duration: 2s;
}
```

### Animation Delays

Apply staggered delays to animations:

```html
<div class="animate-fade" style="animation-delay: 0.2s;">Delayed fade</div>
<div class="animate-fade" style="animation-delay: 0.4s;">More delayed</div>
```

## Performance Considerations

1. **Mobile Optimization** - Animations are reduced on mobile devices (max-width: 768px) for better performance
2. **Reduced Motion** - The system respects `prefers-reduced-motion` preference for accessibility
3. **Lazy Loading** - Scroll-triggered animations only load when needed
4. **GPU Acceleration** - Uses CSS transforms for smooth 60fps animations

## Browser Support

Animations work in all modern browsers:
- Chrome/Edge 26+
- Firefox 16+
- Safari 9+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Default Animations Applied

The system automatically applies these animations:

| Element Type | Default Animation |
|---|---|
| Cards | Fade up on scroll |
| Buttons | Lift effect on hover |
| Headings | Fade down on page load |
| Paragraphs | Fade up on scroll |
| Images | Fade up on scroll |
| Icons | Scale and rotate on hover |
| Social icons | Pulse effect |
| Form inputs | Glow on focus |

## Examples

### Hero Section with Animations
```html
<section>
  <div class="animate-fade-left" style="animation-delay: 0.1s;">
    <h1>Welcome</h1>
  </div>
  <div class="animate-fade-right" style="animation-delay: 0.3s;">
    <img src="banner.jpg" alt="Banner">
  </div>
</section>
```

### Animated Card Grid
```html
<div class="row">
  <div class="col-md-4 stagger-item">
    <div class="card card-hover">Card 1</div>
  </div>
  <div class="col-md-4 stagger-item">
    <div class="card card-hover">Card 2</div>
  </div>
  <div class="col-md-4 stagger-item">
    <div class="card card-hover">Card 3</div>
  </div>
</div>
```

### Feature List with Animations
```html
<ul>
  <li class="stagger-item">
    <i class="fa fa-check icon-animate"></i>
    Feature 1
  </li>
  <li class="stagger-item">
    <i class="fa fa-check icon-animate"></i>
    Feature 2
  </li>
  <li class="stagger-item">
    <i class="fa fa-check icon-animate"></i>
    Feature 3
  </li>
</ul>
```

## Customization Tips

1. **Change Primary Animation Color** - Edit the `#1e6448` color in animations.css glow effects
2. **Adjust Timing** - Change animation durations in seconds (e.g., `0.8s` to `1.5s`)
3. **Add Custom Animations** - Add new `@keyframes` in animations.css and create corresponding classes
4. **Disable Specific Animations** - Remove the class from elements or comment out CSS rules

## Troubleshooting

**Animations not working?**
- Ensure animations.css and animations.js are properly linked in your HTML
- Check browser console for errors
- Clear browser cache
- Verify CSS selectors match your HTML

**Too many animations?**
- Remove automatic classes from specific elements
- Reduce animation duration
- Use `animation-delay` to spread them out

**Performance issues?**
- Reduce number of animated elements
- Increase animation-duration to make them slower
- Disable on mobile using media queries

## Support

For questions or customization, refer to the animation documentation in the CSS file or modify the JavaScript to suit your needs.
