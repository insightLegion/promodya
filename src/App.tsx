import React, { Suspense, useEffect, useState } from 'react';
import { pickVariant, rememberVariant, variants, SHOW_SWITCHER } from './variants';
import { VariantSwitcher } from './components/VariantSwitcher';
import { setVariantTag } from './lib/whatsapp';

export const App: React.FC = () => {
  const [id, setId] = useState(pickVariant);
  useEffect(() => { rememberVariant(id); setVariantTag(id); window.scrollTo(0, 0); }, [id]);
  const Page = variants.find((v) => v.id === id)!.Page;
  return (
    <>
      <Suspense fallback={<div className="min-h-screen bg-neutral-950" />}>
        <Page key={id} />
      </Suspense>
      {SHOW_SWITCHER && <VariantSwitcher current={id} onChange={setId} />}
    </>
  );
};
export default App;
