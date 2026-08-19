# EMBO 2026 cryoEM Workshop — 2DTM Practical Course — Cheatsheet
---

## Section 1: Import movies, preprocessing, and 2DTM

### 1.0 Setup cisTEM project

**Load cisTEM module and launch:**

```bash
module load cisTEM/2.0.0a.20231107-intel-2023.03-CUDA-12.3.2
cisTEM
```

**Create new project:**

- Project → New Project
- Set name: `2DTM_tutorial`

### 1.1 Import example movies

**Navigate to movie import:**

- Assets/Movies → Import

**Import settings:**

- Movie files/paths: `/home/data/part-07-2d-template-matching/movies`
- Voltage: `300` kV
- Spherical aberration: `2.7` mm
- Pixel size: `0.53` Å
- Exposure per frame: `0.8` e/Å²
- ✓ Apply gain reference
- Desired pixel size: `2.0` Å

**Execute:**

- Press **Import**

### 1.2 Setup Workers

**Worker configuration:**

- **CPU workers:** 2 copies, 4 threads each
- **GPU workers:** 1 copy, 8 threads
- **Command path:** `/home/data/part07-2d-template-matching/cistem/$command`

### 1.3 Motion correction

**Run alignment:**

- Actions → Align Movies
- ✓ Enable "Align using central area"
- ✓ Enable "Crop to illuminated area"

### 1.4 CTF estimation

**Estimate CTF parameters:**

- Actions → Find CTF
- ✓ Enable "Estimate sample thickness"

### 1.5 Import template

**Import reference volume:**

- Assets → 3D volumes
- Path: `/home/data/part07-2d-template-matching/template/7PZY_60S_ps2_bfs2.mrc`
- Pixel size: `2.0` Å

### 1.6 2D Template Matching

**Run template matching:**

- Workflow → Template Matching
- Actions → Match Template

**Suggested parameters:**

- Out-of-plane angular step: `3°`
- In-plane angular step: `2°`
- ☐ No defocus search
- ✓ Fast first result

### 1.7 Create Template Matches Package

- Assets/ Template Matches Package

- Check out star file under `Assets/TemplateMatching`

**Example visualization links:**

- [Control area 9](http://www.s1023143047.onlinehome.us/decolace_web_viewer/candida/Control%20area9)
- [Drug area 3](http://www.s1023143047.onlinehome.us/decolace_web_viewer/candida/Drug%20area3)

---

## Section 2: 3D classification with frealign

### 2.1 Copy existing 2DTM results

**Copy pre-processed data from two lamellae:**

```bash
cd /scratch/$USER
cp -r /home/data/part07-2d-template-matching/existing_project/2DTM_drug_vs_control/ ./
```

### 2.2 Create Refinement Package, Reconstruct and Align

```bash
module load cisTEM/2.0.0a.20231107-intel-2023.03-CUDA-12.3.2
cisTEM
```

- Open 2DTM_drug_vs_control.db and click "Migrate"

**Worker configuration:**

- **CPU workers:** 8 copies, 1 threads each
- **Command path:** `/home/data/part07-2d-template-matching/cistem/$command`

- Assets/Refine Pkgs. -> Create
- "Create from MT Package"
- Select MT Package
  - Est. MW: 3000 kDa
  - Largest dimension: 300 A
  - Symmetry: C1
  - Box size: 256
  - Wanted PS: 2.0
  - Num classes: 1

- Actions/Generate 3D -> "Start Reconstruction"

- Assets/Volumes -> Import reference

- Actions/Manual Refine ->
  - Set active reference to temaplte
  - Set resolution to 4.0
  - "Start refinement"

- Close cistem

```bash
cd Assets/Parameters
ls
convert_binary_to_star
```

### 2.2 Setup frealign project with yafw

**Create frealign project:**

In a new terminal

```bash
cd /scratch/$USER/2DTM_drug_vs_control/Assets/Parameters
mkdir frealign
cd frealign
module load uv
module load IMOD/4.11.0
```

```bash
uvx yafw create-project \
  ../Assets/Parameters/output_par_2_1.star \
  ../Assets/ParticleStacks/particle_stack_0.mrc \
  CAND \
  1.06
```

**Create binned stack:**

```bash
cd CAND
```

```bash
uvx yafw create-binned-stack 4
```

**Create refinement job:**

```bash
uvx yafw create-job \
  --nrounds 50 \
  --focus-mask "216.7 259.4 347 80" \
  CANDB4.mrc
```


### 2.3 Run frealign refinement

**Open a new terminal and run:**

```bash
module load frealign
cd /scratch/$USER/2DTM_drug_vs_control/frealign/CAND/job0001
```

```bash
frealign_run_refine
```

**Monitor progress:**

```bash
tail -f frealign.log
```

### 2.4 Analyze class occupancies

```bash
uvx yafw class-occupancy --iteration 8 --groups "14715"
```


### 2.5 Create unbinned reconstructions

```bash
mkdir unbinned
```

```bash
cp CAND_51_r*.par unbinned/
cp mparameters unbinned
```

```bash
cd unbinned
```

- Edit mparameters

```bash
frealign_calc_reconstruction 51
```


### 2.5 Calculate local resolution with RESOLVE

**Run RESOLVE for map analysis:**

```bash
uvx --with git+https://github.com/DavidKart/RESOLVE.git \
  --from resolve RESOLVE \
  --mode single \
  --config Refined-Maps \
  --apix 2.0 \
  --outputDir test \
  --fast \
  --input1 2DTM_drug_vs_control/frealign/CAND/job0002/unbin/scratch/CAND_51_r1_map1.mrc \
  --input2 2DTM_drug_vs_control/frealign/CAND/job0002/unbin/scratch/CAND_51_r1_map2.mrc
```



