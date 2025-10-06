import React from 'react';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from './components/ui/collapsible';

const App = () => {
  return (
    <div>
      <h1>My React App</h1>
      <Collapsible>
        <CollapsibleTrigger>Toggle Content</CollapsibleTrigger>
        <CollapsibleContent>
          <p>This is the collapsible content!</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default App;