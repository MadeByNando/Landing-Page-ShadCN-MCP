# Building Modern Landing Pages with ShadCN MCP Server, Unicorn Studio & GSAP

A comprehensive guide to creating stunning, interactive landing pages that go beyond basic ShadCN templates using Cursor's MCP server integration, Unicorn Studio for interactive backgrounds, and GSAP for smooth animations.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Setting up ShadCN MCP Server](#setting-up-shadcn-mcp-server)
3. [Creating the Next.js Project](#creating-the-nextjs-project)
4. [Integrating ShadCN](#integrating-shadcn)
5. [Customizing with TweakCN](#customizing-with-tweakcn)
6. [Building the Landing Page Structure](#building-the-landing-page-structure)
7. [Adding Interactive Backgrounds with Unicorn Studio](#adding-interactive-backgrounds-with-unicorn-studio)
8. [Enhancing with GSAP Animations](#enhancing-with-gsap-animations)
9. [Final Touches and Optimization](#final-touches-and-optimization)

## Prerequisites

- Cursor IDE installed
- Node.js and npm
- GitHub account (for MCP server token)
- Basic knowledge of React/Next.js and Tailwind CSS

## Setting up ShadCN MCP Server

### 1. Configure MCP Server in Cursor

1. Open Cursor and press `Ctrl+L` to open the chat window
2. Go to Chat Settings → Tools and Integrations
3. Click "New MCP Server"

### 2. Add ShadCN MCP Configuration

Add the following configuration to your MCP servers:

```json
{
  "shadcn-ui": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-shadcn-ui"],
    "env": {
      "GITHUB_TOKEN": "your_github_token_here"
    }
  }
}
```

### 3. Generate GitHub Token

1. Go to [GitHub Settings → Personal Access Tokens](https://github.com/settings/personal-access-tokens)
2. Click "Generate new token"
3. Set token name (e.g., "shadcn-mcp-server")
4. Select "Public repositories" scope
5. Generate and copy the token
6. Replace `your_github_token_here` in the configuration above

### 4. Verify Installation

After saving, you should see the ShadCN MCP server listed with "7 tools, 5 prompts enabled" in your Cursor settings.

## Creating the Next.js Project

### 1. Initialize Next.js Project

```bash
npx create-next-app@latest my-landing-page
```

Configure with these options:

- ✅ TypeScript
- ❌ ESLint (optional)
- ✅ Tailwind CSS
- ✅ src/ directory
- ✅ App Router
- ✅ Import alias
- ❌ Turbopack

### 2. Start Development Server

```bash
cd my-landing-page
npm run dev
```

Your app will be available at `http://localhost:3000`

## Integrating ShadCN

### 1. Initialize ShadCN

```bash
npx shadcn@latest init
```

Choose:

- Base color: `neutral`
- CSS variables: Yes

### 2. Enable Dark Mode by Default

In Cursor's chat, prompt:

```txt
I've integrated ShadCN into this Next.js project. Ensure that by default we're using dark mode.
```

The AI will automatically configure dark mode as the default theme.

## Customizing with TweakCN

### 1. Visit TweakCN

Go to [tweakcn.com](https://tweakcn.com) and click "Start Customizing"

### 2. Choose a Theme

Browse through predefined templates like:

- Violet Bloom
- Ocean Breeze
- Sunset Glow
- And many more...

### 3. Customize Colors and Typography

- Edit colors in the color palette
- Modify typography settings
- Adjust spacing and border radius

### 4. Export Theme

1. Click "Code" when satisfied with your theme
2. Copy the CSS code (includes root, dark, and theme-inline selectors)
3. Paste into your `src/app/globals.css` file, replacing the existing theme variables

## Building the Landing Page Structure

### 1. Create the Basic Landing Page

Use this prompt in Cursor's chat:

```txt
Now, use the ShadCN MCP server to bring in necessary components to build a SaaS landing page for an AI-driven website analytics and sales platform called "Stats AI".

The design should be fully fluid, meaning it goes all the way to the very left and right edge of the browser regardless of how large it is.

Integrate a navbar with:
- Logo on the left
- Primary nav in the middle with five links
- Navbar CTA buttons on the right that say "Join Up" and "Login"
- "Join Up" should be emphasized with primary color
- "Login" will be secondary

The hero section should:
- Span 100% viewport height (100vh)
- Feature a large headline aligned to the lower left corner with good white space
- Headline should say "Intelligent Analytics Finally"
- Include a CTA button called "Try It Out"
- Designate a div that sits behind everything for interactive background (label it as "unicorn-studio-container")
```

### 2. Add More Sections

After the initial structure is created, add more content:

```txt
Add a few more sections to this landing page while utilizing ShadCN components.
```

This will typically add:

- Features section
- Pricing section
- Testimonials section
- Footer

## Adding Interactive Backgrounds with Unicorn Studio

### 1. Create Unicorn Studio Account

Visit [unicorn.studio](https://unicorn.studio) and create an account.

### 2. Choose or Create an Effect

Options include:

- Browse predefined templates
- Create custom shader effects
- Use node-based approach for complex animations

### 3. Customize Your Effect

For example, using "Glyph Dither" template:

1. Remove unwanted elements (like text)
2. Modify 3D shapes (try "Tricylinder")
3. Adjust properties:
   - Scale
   - Mouse tracking (`trackMouse` property)
   - Position (X/Y coordinates)

### 4. Match Background Colors

1. Get your site's background color from `globals.css` (e.g., `#1A1B1E`)
2. In Unicorn Studio, create a rectangle
3. Set it to "Fit to Artboard"
4. Apply your background color
5. Adjust blend mode if needed

### 5. Export and Integrate

1. Click "Export" → "Embed"
2. Copy the embed code
3. In Cursor, paste the script and prompt:

```txt
This is a Unicorn Studio project. Place it in the unicorn-studio-container div I told you about earlier. Ensure that it is 100% width and height.
```

## Enhancing with GSAP Animations

### 1. Install GSAP

```bash
npm install gsap
```

### 2. Create Character-by-Character Animation

For the main headline animation:

```txt
I installed GSAP. Use it to create a stagger animation on the headline - type one character at a time. Each character should animate from the Y position down and up into the default position. Make sure that each word is encased in its own div so that the parent div is overflow hidden. That way the characters are animating from nowhere. This animation should occur on load.
```

### 3. Add Scroll-Triggered Animations

For testimonial cards or other sections:

```txt
When the user scrolls down, create a scroll-activated animation for the testimonial cards using GSAP. Each card should start with opacity: 0 and transform: translateY(100px), then animate to opacity: 1 and transform: translateY(0) when they come into view. Use GSAP's ScrollTrigger and stagger animation to create a smooth sequential reveal effect for all the cards.
```

## Advanced Testimonial Section

### Create Custom Marquee Testimonials

```txt
Underneath the hero section should be a series of testimonial cards. Two rows each with 10 cards. The top row should slowly animate to the left and the bottom row should slowly animate to the right. Both are infinite marquees. Each testimonial card should have an avatar, a person's name, their quote, and the company they represent. Use ShadCN components where necessary. Remove the current testimonial section.
```

This creates:

- Infinite scrolling testimonials
- Dual-direction animation
- Professional card layout
- Avatar integration

## Final Touches and Optimization

### 1. Performance Considerations

- **GPU Effects**: Use Unicorn Studio effects sparingly to avoid performance issues
- **Animation Optimization**: Ensure GSAP animations are smooth and don't block the main thread
- **Responsive Design**: Test on various screen sizes

### 2. Accessibility

- Ensure animations respect `prefers-reduced-motion`
- Maintain proper contrast ratios
- Include proper ARIA labels

### 3. SEO Optimization

- Add proper meta tags
- Ensure content is crawlable
- Optimize loading performance

## Tips for Success

1. **Start Simple**: Begin with basic ShadCN components before adding complex animations
2. **Test Frequently**: Check your site on different devices and browsers
3. **Performance First**: Monitor performance impact of interactive elements
4. **Iterate**: Use the AI assistant to refine and improve your design
5. **Brand Consistency**: Ensure all elements align with your brand guidelines

## Troubleshooting Common Issues

### MCP Server Not Working

- Verify GitHub token has correct permissions
- Check MCP server configuration syntax
- Restart Cursor after configuration changes

### Animations Not Triggering

- Ensure GSAP is properly installed
- Check for JavaScript console errors
- Verify element selectors are correct

### Unicorn Studio Background Not Showing

- Check div container is properly positioned
- Verify embed code is complete
- Ensure z-index layering is correct

## Conclusion

This approach combines the power of ShadCN's component library with modern interactive design tools to create landing pages that stand out from typical templates. The key is balancing visual appeal with performance and usability.

By following this guide, you'll be able to create professional, interactive landing pages that engage users while maintaining the development speed benefits of component libraries and AI assistance.

Remember: The goal is not just to make things look different, but to create experiences that convert visitors into customers while maintaining excellent performance and accessibility standards.
