# Fourier Epicycle Visualizer

A flexible, interactive web-based visualizer for exploring Fourier epicycles with real-time parameter controls and export functionality. Built with React and TypeScript for modern web development and easy deployment.

## Features

- **Interactive Controls**: Real-time sliders for amplitudes (J, K, L) and frequencies (a, b, c)
- **Dual Animation Modes**:
  - **Canvas Rotating**: The entire visualization rotates while the K segment appears stationary
  - **Segment Rotating**: Canvas remains still while the J segment rotates
- **Real-time Equation Display**: Shows the current mathematical equation being visualized
- **Export Functionality**: Generate standalone HTML files for sharing or embedding
- **Responsive Design**: Works on both desktop and mobile devices
- **Beautiful UI**: Modern, intuitive interface with smooth animations

## Mathematical Foundation

The visualizer implements the Fourier epicycle equation:

```
z(t) = J·e^(i·a·π/180·t) + K·e^(b·π/180·t) + L·e^(c·π/180·t)
```

Where:
- **J, K, L** are real number amplitudes (0-10 range)
- **a, b, c** are integer frequencies (-20 to 20 range)
- **t** is time
- **π/180** converts degrees to radians

## Default Parameters

The visualizer starts with these default values:
- J = 4.3 (First amplitude)
- K = 1.9 (Second amplitude)  
- L = 2.2 (Third amplitude)
- a = 5 (First frequency)
- b = -1 (Second frequency)
- c = -17 (Third frequency)

## How to Use

### Development
1. **Install Dependencies**: Run `npm install` to install required packages
2. **Start Development Server**: Run `npm start` to launch the development server
3. **Build for Production**: Run `npm run build` to create optimized production files

### Using the Application
1. **Adjust Parameters**: Use the sliders to modify amplitudes and frequencies
2. **Switch Animation Modes**: Choose between the two rotation modes using the radio buttons
3. **Play/Pause**: Control animation playback with the play/pause button
4. **Export**: Click "Export Config" to download your current configuration
5. **Reset**: Use "Reset to Default" to return to the initial parameters

## File Structure

- `src/` - Source code directory
  - `components/` - React components
    - `FourierVisualizer.tsx` - Main component
    - `Controls.tsx` - Control panel component
    - `Canvas.tsx` - Visualization canvas component
  - `types/` - TypeScript type definitions
  - `App.tsx` - Main application component
- `public/` - Static assets
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `README.md` - This documentation file
- `DEPLOYMENT.md` - Deployment guide for Dreamhost

## Technical Details

- **React + TypeScript**: Modern, maintainable codebase with type safety
- **Canvas-based Rendering**: Uses HTML5 Canvas for smooth, hardware-accelerated graphics
- **Complex Number Handling**: Implements complex exponential calculations using Euler's formula
- **Path Tracing**: Maintains a trail of the epicycle's path for visual appeal
- **Responsive Canvas**: Automatically adjusts to window size changes
- **Export System**: Generates configuration files for sharing and backup
- **Component-based Architecture**: Modular, reusable components

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Export Format

The export feature generates a JSON configuration file that includes:
- All current parameter values
- The selected animation mode
- Timestamp of export
- Can be imported back into the application (future feature)

This makes it easy to share specific epicycle configurations or backup your settings.

## Customization

The visualizer is designed to be easily customizable:
- Modify the CSS files for different visual styles
- Adjust the parameter ranges in the Controls component
- Change the animation speed by modifying the time increment in Canvas.tsx
- Add new animation modes by extending the AnimationMode type and Canvas component
- Add new parameters by extending the FourierParams interface

## Mathematical Applications

This visualizer is useful for:
- **Educational Purposes**: Understanding complex numbers and Fourier series
- **Mathematical Visualization**: Exploring the relationship between parameters and resulting patterns
- **Art and Design**: Creating interesting geometric patterns
- **Research**: Analyzing the behavior of different parameter combinations

## Deployment

This React app is designed to be easily deployed to shared hosting providers like Dreamhost. See `DEPLOYMENT.md` for detailed deployment instructions.

## License

This project is open source and available under the MIT License.
