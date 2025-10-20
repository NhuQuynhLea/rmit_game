// ============================================
// INTRO SCREEN COMPONENT
// ============================================

import { createButton } from '../ui/Button.js';

export function createIntroScreen(onComplete) {
  const container = document.createElement('div');
  container.className = 'intro-screen';
  
  let step = 0;
  
  const story = [
    {
      title: 'Mental Health in Australia',
      text: '4 million Australians live with a mental health condition. 1 in 2 have a chronic disease. 2.4 million face both physical and mental health challenges.',
      image: 'public/mental-health-stats.jpeg',
    },
    {
      title: 'Understanding the Impact',
      text: 'Young Australians, LGBTIQ+ communities, and those facing financial stress are among the higher risk groups. Mental health affects us all differently.',
      image: 'public/risk-groups.jpeg',
    },
    {
      title: 'The Power of Connection',
      text: 'Support, understanding, and connection can make all the difference. Together, we can break the silence and build resilience.',
      image: 'public/support-group.jpeg',
    },
    {
      title: 'Your Journey Begins',
      text: 'You live in a small room. Four walls, one window, and the weight of your thoughts. Each day brings choices that shape your mental wellbeing.',
      icon: '🏠',
    },
    {
      title: 'Our Ambition',
      text: 'This game explores the daily reality of living with mental health challenges. There is no winning or losing—only understanding, empathy, and living one day at a time.',
      icon: '💙',
    },
  ];
  
  const render = () => {
    const currentStory = story[step];
    
    container.innerHTML = `
      <div class="max-w-4xl w-full" style="padding: 1rem;">
        <div class="card p-8 md:p-12 animate-fadeIn">
          <div class="text-center flex flex-col gap-6">
            <h2 class="text-3xl md:text-4xl font-bold mb-4" style="color: white;">
              ${currentStory.title}
            </h2>
            
            ${currentStory.image ? `
              <div style="width: 100%; height: 24rem; border-radius: 0.5rem; overflow: hidden; margin-bottom: 1.5rem;">
                <img src="${currentStory.image}" alt="${currentStory.title}" style="width: 100%; height: 100%; object-fit: contain;" />
              </div>
            ` : `
              <div class="animate-pulse" style="font-size: 6rem; margin-bottom: 1.5rem;">${currentStory.icon}</div>
            `}
            
            <p class="text-xl md:text-2xl" style="color: #e5e7eb; line-height: 1.75; max-width: 48rem; margin: 0 auto;">
              ${currentStory.text}
            </p>
            
            <div class="flex gap-2 justify-center pt-4">
              ${story.map((_, index) => `
                <div style="
                  width: 8px;
                  height: 8px;
                  border-radius: 50%;
                  background-color: ${index === step ? '#3b82f6' : index < step ? '#1e40af' : '#374151'};
                  transform: ${index === step ? 'scale(1.5)' : 'scale(1)'};
                  transition: all 0.3s;
                "></div>
              `).join('')}
            </div>
            
            <div id="button-container" style="padding-top: 1rem;"></div>
          </div>
        </div>
      </div>
    `;
    
    const buttonContainer = container.querySelector('#button-container');
    const button = createButton({
      text: step < story.length - 1 ? 'Continue' : 'Begin Your Journey',
      onClick: handleNext,
      variant: 'primary'
    });
    buttonContainer.appendChild(button);
  };
  
  const handleNext = () => {
    if (step < story.length - 1) {
      step++;
      render();
    } else {
      onComplete();
    }
  };
  
  render();
  
  return container;
}
