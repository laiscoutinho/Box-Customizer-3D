# 📦 Box Customizer 3D

## Visão geral

Aplicação web para personalização de embalagens (ex: caixinhas de aniversário) com visualização interativa em 3D.

O usuário pode:

* Escolher um modelo de caixa
* Personalizar cada face (cores ou imagens)
* Visualizar em tempo real em 3D (rotacionar, zoom, selecionar faces)
* Gerar o **plano 2D (dieline)** pronto para impressão

---

## ✨ Funcionalidades

### 🎨 Personalização

* Seleção individual de faces
* Aplicação de:

  * Cor (HEX / RGB)
  * Imagem (upload)
* Opção de aplicar padrão global (ex: interior igual em todos os lados)

### 🧊 Visualização 3D

* Renderização em tempo real
* Rotação livre
* Destaque da face selecionada
* Preview fiel do resultado final

### 🧾 Geração de plano (2D)

* Exportação da caixa desmontada
* Formato ideal: PNG / SVG / PDF
* Layout pronto para impressão e recorte

---

## 🧠 Diferencial

* Preview 3D interativo antes da impressão
* Controle granular por face
* Experiência visual simples e direta

---

## 🛠️ Stack sugerida

### Frontend

* React
* Three.js (renderização 3D)
* React Three Fiber (integração com React)
* Zustand (estado leve)

### Exportação 2D

* Canvas API / SVG generator
* Ou lib tipo `html-to-image`

---

## 📁 Estrutura de pastas (frontend)

```bash
src/
│
├── app/
│   ├── App.tsx
│   ├── routes.tsx
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── ColorPicker.tsx
│   │
│   ├── editor/
│   │   ├── FaceSelector.tsx
│   │   ├── TextureUploader.tsx
│   │   ├── ControlsPanel.tsx
│
│   ├── three/
│   │   ├── Scene.tsx
│   │   ├── BoxModel.tsx
│   │   ├── CameraControls.tsx
│
├── features/
│   ├── box/
│   │   ├── boxStore.ts (Zustand)
│   │   ├── boxTypes.ts
│   │   ├── boxUtils.ts
│
├── hooks/
│   ├── useTexture.ts
│   ├── useExport.ts
│
├── services/
│   ├── exportService.ts
│
├── utils/
│   ├── color.ts
│   ├── canvas.ts
│
├── assets/
│
└── styles/
```
---