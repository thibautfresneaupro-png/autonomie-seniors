# Pack de prompts — Autonomie Libre (générateur local)

Direction artistique cohérente pour tout le site. Génère sans watermark, en photoréalisme éditorial.
Palette : sauge (#E4EDE6), crème (#FBF7F0), bois clair, terracotta (#D97757), vert profond (#1E4D3B).

## STYLE DNA (à ajouter à la fin de CHAQUE prompt positif)
```
warm natural window light, contemporary Scandinavian interior, sage green and warm cream palette, light wood, plants, editorial magazine photography, photorealistic, natural skin texture, shallow depth of field, shot on Leica Q3, high detail, no text, no watermark, no logo
```

## NEGATIVE PROMPT (commun, surtout pour les plans avec personnes)
```
deformed hands, extra fingers, missing fingers, fused fingers, mutated hands, malformed limbs, extra arms, extra legs, bad anatomy, disfigured, blurry, low quality, jpeg artifacts, watermark, text, logo, signature, cartoon, illustration, 3d render, plastic skin, oversaturated, uncanny, doll-like, dead eyes
```

## Réglages suggérés (Flux / SDXL)
- Résolution : 1600×900 (hero), 1200×800 (cartes), 1200×1200 (carré).
- Flux : guidance ~3.5, steps 28–40. SDXL : CFG 5–7, steps 30–40, sampler DPM++ 2M Karras.
- Mains : active ADetailer (hands) / inpaint si besoin. Ou compose pour éviter les mains.

## 1. HERO — accueil (aidant + senior), mains posées à plat sur les genoux
Cinematic editorial photograph, a warm candid moment between a smiling silver-haired woman in her 70s and her adult daughter in her 50s sitting close on a cream sofa, both looking at each other, hands resting flat on their laps, bright contemporary Scandinavian living room, golden hour window light, genuine emotion + STYLE DNA. 1600×900.

## 2. MONTE-ESCALIER (sans personne)
Photorealistic interior photograph, a sleek modern stairlift with a slim rail and a sage green seat on a contemporary light-wood staircase, bright minimalist home, no people, architectural digest style, shot on Sony A7IV 24mm f/4 + STYLE DNA. 1200×800.

## 3. DOUCHE ACCESSIBLE (sans personne)
Photorealistic interior photograph, a stylish modern accessible walk-in shower, matte black fixtures, light wood vanity, sage green zellige tiles, wooden shower bench, warm natural light, contemporary minimalist bathroom, no people, architectural digest style + STYLE DNA. 1200×800.

## 4. TÉLÉASSISTANCE (objet, sans personne)
Photorealistic product photograph, a discreet modern medical alert pendant and a small sleek white base station on a light wooden side table next to a cup of tea and a book, bright living room softly blurred behind, no people, no hands, shot on Sony A7IV 85mm f/1.8 + STYLE DNA. 1200×800.

## 5. AIDES FINANCIÈRES (sans personne)
Photorealistic still life, a neat desk with official French administrative documents, a pair of reading glasses, a pen and a cup of coffee, warm natural light, light wood desk, sage and cream tones, shallow depth of field, no people, no hands, no readable text + STYLE DNA. 1200×800.

## 6. SENIOR ACTIVE (portrait buste, mains-safe)
Photorealistic portrait, a vibrant active silver-haired woman in her 70s smiling in a bright modern kitchen, holding a ceramic mug with both hands wrapped around it, waist-up framing, warm natural light, genuine joyful expression, natural skin texture + STYLE DNA. 1200×1200.

## 7. AIDANT AU TÉLÉPHONE (mains-safe)
Photorealistic lifestyle photograph, a woman in her 50s sitting at a bright desk looking at a laptop, one hand resting flat on the desk, thoughtful calm expression, contemporary home office, warm natural light, sage and cream tones + STYLE DNA. 1200×800.

## 8. AMÉNAGEMENT — détail (sans personne)
Photorealistic interior detail, elegant matte black grab bars and a folded shower seat in a modern sage-tiled bathroom, light wood accents, warm natural light, no people, architectural digest style, high detail + STYLE DNA. 1200×800.

## Astuces mains
1. Compose sans mains visibles : buste, mains à plat, hors cadre, ou objet simple (tasse).
2. ADetailer / inpaint : masque les mains, régénère avec « realistic hands, five fingers, natural ».
3. Évite doigts entrelacés / mains qui se touchent / gestes complexes.
4. Plans produit/intérieur sans personne = zéro risque.

## Dépôt des images
autonomie-seniors/assets/img/ : hero.jpg, monte-escalier.jpg, douche.jpg, teleassistance.jpg, aides.jpg, senior-active.jpg, aidant.jpg, detail.jpg. Préviens-moi pour intégration (remplacement des URLs catbox temporaires).
