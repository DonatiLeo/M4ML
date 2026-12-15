---
theme: slidev-theme-mobileai
title: "Outils Mathématiques pour le Machine Learning — Analyse de Données Multivariées"
author: "Leombattista Donati"
class: cover-slide
hideInToc: true
---

# Outils Mathématiques pour le Machine Learning

<div class="cover-subtitle">Analyse de Données Multivariées</div>

<div class="cover-meta">
  <strong>Leombattista Donati</strong> · leo.donati@univ-cotedazur.fr<br>
  M1 MIAGE — DS4H — Université Côte d'Azur · 2025–2026
</div>

---
title: "Description bidimensionnelle"
level: 1
---

# Analyse de Données Multivariées

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 3 : Analyse de Données Multivariées</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '1.'">
    <h3>1. Description bidimensionnelle</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Corrélation linéaire"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# Corrélation linéaire

---
title: "Corrélation linéaire"
level: 3
---

# Corrélation linéaire

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "Liaison entre deux variables"
level: 3
---

# Liaison entre deux variables

<div class="block-defn">
<div class="block-title">Prinicpe</div>

On suppose que l'on observe pour $n$ individus deux attributs quantitatifs $X$ et $Y$ :  on a deux vecteurs $x$ et $y$ de $\mathbb{R}^n$ :

$$
x =
\begin{pmatrix}
x_1\\ x_2\\ \vdots\\ x_n 
\end{pmatrix}
\mbox{ et } y =
\begin{pmatrix}
y_1\\ y_2\\ \vdots\\ y_n 
\end{pmatrix}
$$

</div>

---
title: "Corrélation"
level: 3
---

# Corrélation

<div class="block-defn">
<div class="block-title">Etude graphique</div>

Pour examiner s'il y a une liaison entre les deux variables, on représente cette série double par un <span class="text-red"><strong>nuage de points</strong></span>.<br>
Chaque observation correspond à un point $(x_i, y_i)\in\mathbb{R}^2$.
La forme de ce nuage peut donner une idée du type de liaison (corrélation) à chercher.

</div>

<div class="block-rem">
<div class="block-title">Remarque</div>

Un certain couple $(x_k, y_l)$ qui apparaît plusieurs fois dans la série ne va apparaître qu'une fois dans le nuage de points.

</div>

---
title: "Coefficient de corrélation linéaire"
level: 3
---

# Coefficient de corrélation linéaire

<div class="block-defn">
<div class="block-title">Définition</div>

Le <span class="text-red"><strong>coefficient de corrélation linéaire</strong></span> (proposé par Pearson) mesure exclusivement le caractère linéaire du nuage de points.

$$
r = r(X ; Y) = \frac{Cov(X,Y)}{\sigma_x\ \sigma_y} =  \frac{\frac{1}{n} \sum_{i=1}^n (x_i-\overline{x})(y_i-\overline{y})}{\sigma_x\ \sigma_y}
$$

</div>

---
title: "Propriétés de r"
level: 3
---

# Propriétés de r

<div class="block-prop">
<div class="block-title">Proposition</div>

On a 

$$
-1 \leq r \leq 1
$$

Et lorsque 

$$
|r| = 1
$$

cela signifie qu'il existe une relation linéaire (affine) entre les deux variables :

$$
\forall i\in [[1,n]],\ ax_i+by_i+c = 0
$$

</div>

---
title: "Propriété géométrique"
level: 3
---

# Propriété géométrique

<div class="block-prop">
<div class="block-title">Proposition</div>

Si on considère les vecteurs centrés

$$
x - \mathbf{\overline{x} }=
\begin{pmatrix}
x_1- \overline{x}\\ x_2- \overline{x}\\ \vdots\\ x_n - \overline{x}
\end{pmatrix}
\mbox{ et } y -  \mathbf{\overline{y} } =
\begin{pmatrix}
y_1- \overline{y}\\ y_2- \overline{y}\\ \vdots\\ y_n - \overline{y}
\end{pmatrix}
$$

alors 

$$
|| x - \mathbf{\overline{x} } ||_2 = \sigma_x \mbox{ et } || y -  \mathbf{\overline{y} } ||_2 = \sigma_y
$$

</div>

---
title: "Propriété géométrique"
level: 3
---

# Propriété géométrique

<div class="block-prop">
<div class="block-title">Proposition</div>

La covariance $Cov(X,Y)$ est le <span class="text-red"><strong>produit scalaire</strong></span> entre les deux vecteurs centrés.<br>
Donc le coefficient de Pearson $r$ est le <span class="text-red"><strong>cosinus</strong></span> de l'angle formé par les deux vecteurs centrés de $\mathbb{R}^n$.<br>

$r = \pm 1 \Rightarrow$ angle nul ou $\pi$<br>
$r = 0 \Rightarrow$ angle $\frac{\pi}{2}$

</div>

---
title: "Corrélation multiple"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# Corrélation multiple

---
title: "Avec $p$ variables numériques"
level: 3
---

# Avec $p$ variables numériques

<div class="block-defn">
<div class="block-title">Définition</div>

Si on observe $p$ caractères numériques sur une population de $n$ individus, on a une matrice $\mathbf{X}$ à $n$ lignes et $p$ colonnes:

- Chaque colonne est une variable (un caractère)
- Chaque ligne est un individu

</div>

---
title: "Données centrées"
level: 3
---

# Données centrées

<div class="block-defn">
<div class="block-title">Définition</div>

L'<span class="text-red"><strong>opérateur de recentrage</strong></span> est la matrice $A$ :

$$
A = I_n - \frac{1}{n} \mathbf{1}\cdot\mathbf{1}^T
$$

où $\mathbf{1}$ est le vecteur colonne de $\mathbb{R}^n$ dont tous les coefficients sont égaux à $1$ donc $\mathbf{1}\cdot\mathbf{1}^T$ est une matrice $n\times n$ de $1$.

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

Si on pose 
$
\mathbf{Y} = A\cdot \mathbf{X}
$
alors chaque colonne de $\mathbf{Y}$ est une variable centrée (c'est-à-dire de moyenne nulle).

</div>

---
title: "Opérateur de recentrage"
level: 3
---

# Opérateur de recentrage

<div class="block-defn">
<div class="block-title">Preuve</div>

Si on appelle  $x^1,x^2,\ldots, x^p$ les colonnes de $X$, et 
$\mathbf{g} = (\overline{x^1}, \overline{x^2}, \ldots, \overline{x^p})$ le vecteur des moyennes arithmétiques de chaque variable, alors

- $\mathbf{g} = \frac{1}{n} \mathbf{1}^T X$
- pour centrer $X$ il faut soustraire la moyenne à chaque colonne, donc $Y$, le <span class="text-red"><strong>tableau centré</strong></span> associé à $X$, est               
$$
\begin{aligned} Y &=X - \mathbf{1}\mathbf{g} = X - \mathbf{1}\left(\frac{1}{n} \mathbf{1}^T X\right) = X - \frac{1}{n} \mathbf{1}\mathbf{1}^T X\\                 Y &= \left(I_n - \frac{1}{n} \mathbf{1}\mathbf{1}^T\right)X \end{aligned}
$$

</div>

---
title: "Opérateur de recentrage"
level: 3
---

# Opérateur de recentrage

<div class="block-ex">
<div class="block-title">Exemple</div>

Pour $n = 3$ l'opérateur de recentrage est

$$
A = I_3 - \frac{1}{3} \mathbf{1}\mathbf{1}^T = 
\begin{pmatrix}
1 & 0 & 0\\
0 & 1 & 0\\
0 & 0 & 1  
\end{pmatrix}
- \frac{1}{3}
\begin{pmatrix}
1 & 1 & 1\\
1 & 1 & 1\\
1 & 1 & 1
\end{pmatrix}
=
\begin{pmatrix}
\frac{2}{3} & -\frac{1}{3} & -\frac{1}{3}\\
-\frac{1}{3} & \frac{2}{3} & -\frac{1}{3}\\
-\frac{1}{3} & -\frac{1}{3} & \frac{2}{3}
\end{pmatrix}
$$

</div>

---
title: "Données centrées réduites"
level: 3
---

# Données centrées réduites

<div class="block-defn">
<div class="block-title">Définition</div>

Le <span class="text-red"><strong>tableau des données centrées--réduites</strong></span> est 

$$
Z = YD_{1/s}
$$

où $D_{1/s}$ est une matrice diagonale $p\times p$ dont les éléments sont les inverses des écart-types de chaque variable.

</div>

---
title: "Matrice des variances--covariances"
level: 3
---

# Matrice des variances--covariances

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>matrice des variances-covariances</strong></span> des $p$ variables est la matrice carrée

$$
V = \frac{1}{n} \mathbf{Y}^T\cdot \mathbf{Y}
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

La diagonale de $V$ donne la <span class="text-red"><strong>variance</strong></span> de chaque variable<br>
En position $(i,j)$ on trouve la <span class="text-red"><strong>covariance</strong></span> entre la variable $i$ et la variable $j$.

</div>

---
title: "Matrice des variances--covariances"
level: 3
---

# Matrice des variances--covariances

<div class="block-prop">
<div class="block-title">Proposition</div>

$$
V = \begin{pmatrix}
\sigma_1^2 & s_{12} & s_{13} & \cdots & s_{1p}\\
s_{21} & \sigma_2^2 & s_{23} & \cdots & s_{2p}\\
\vdots & \vdots & & \vdots\\
s_{p1} & s_{p2} & s_{p3} & \cdots & \sigma_p^2
\end{pmatrix}
$$

$V$ est symétrique et définie positive.

</div>

---
title: "Matrice de corrélation"
level: 3
---

# Matrice de corrélation

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>matrice de corrélation</strong></span>, notée $\mathbf{R}$ est la matrice $p\times p$ qui donne pour chaque couple d'indice $(i,j)$ le coefficient de corrélation linéaire $r_{ij}$ entre la variable $i$ et la variable $j$.

$$
R = \begin{pmatrix}
1 & r_{12} & r_{13} & \cdots & r_{1p}\\
r_{21} & 1 & r_{23} & \cdots & r_{2p}\\
\vdots & \vdots & & \vdots\\
r_{p1} & r_{p2} & r_{p3} & \cdots & 1
\end{pmatrix}
$$

</div>

---
title: "Matrice de corrélation"
level: 3
---

# Matrice de corrélation

<div class="block-prop">
<div class="block-title">Proposition</div>

Si chaque variable est centrée--réduite, alors $V$ et $R$ sont identiques.
Sinon on a $R = \frac{1}{n} Z^T Z$ et $Z = Y D_{1/s}$ donc

$$
R = D_{1/s}\cdot V\cdot D_{1/s}
$$

où $D_{1/s}$ est la matrice diagonale composée des inverses des écart--types.

</div>

---
title: "Corrélations linéaires"
level: 3
---

# Corrélations linéaires

install.packages("car")<br>
library(car)<br>
pairs( disp + wt + mpg + hp, pch = 19, data = mtcars)   <br>                

<img src="/assets/dispersion.png" class="mx-auto max-h-72 rounded-lg" />

---
title: "Coefficient de corrélation multiple"
level: 3
---

# Coefficient de corrélation multiple

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $Y$ une variable numérique et $X^1, X^2,\ldots, x^p$ $p$ variables numériques.<br>
Le <span class="text-red"><strong>coefficient de corrélation multiple $R$</strong></span> est alors la valeur maximale du 
coefficient de corrélation linéaire entre $Y$ et toutes combinaisons linéaires des $X^k$

$$
R = \sup_{a_1, a_2,a_p}\ r(Y ; \sum_{j=1}^p a_jX^j)
$$

</div>

---
title: "Corrélation multiple"
level: 3
---

# Corrélation multiple

<div class="block-prop">
<div class="block-title">Proposition</div>

- $R \leq 1$
- Si $R=1$ alors on peut écrire $Y = a_0 + \sum_{j=1}^p a_jX^j$
- $R$ mesure l'opportunité de rechercher un modèle de <span class="text-red"><strong>régression linéaire</strong></span> entre $Y$ et les $X^{i}$

</div>

---
title: "Deux variables ordinales"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# Deux variables ordinales

---
title: "Corrélation des rangs"
level: 3
---

# Corrélation des rangs

<div class="block-defn">
<div class="block-title">Principe</div>

<span class="text-red"><strong>Variables ordinales</strong></span> : variables qualitatives mais dont l'ordre des modalités a un sens ou bien les données d'un classement (l'ordre importe plus que la valeur)
<br>
Problématique : recherche d'une corrélation entre l'ordre selon deux variables ordinales : comparaison des classements.
<br>
Pour chaque variable, on associe à chaque individu un nombre 
entier entre $1$ et $n$ qui correspond à son classement (pour cette variable)

</div>

---
title: "Coeficient de Sperman"
level: 3
---

# Coeficient de Sperman

<div class="block-defn">
<div class="block-title">Définition</div>

Si $r$ et $s$ donnent les classements de deux variables ordinales $X$ et $Y$, alors le  <span class="text-red"><strong>coefficient de corrélation de Spearman</strong></span> est

$$
r_s = \frac{cov(r,s)}{\sigma_r \sigma_s}
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

- $r_s = 1$ signifie que les deux classements sont identiques
- $r_s = -1$ signifie qu'ils sont inversés
- $r_s = 0$ les deux classements sont indépendants

</div>

---
title: "Numérique - Quantitative"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# Numérique - Quantitative

---
title: "Rapport de corrélation"
level: 3
---

# Rapport de corrélation

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $X$ est une variable <span class="text-red"><strong>qualitative</strong></span> à $p$ modalités 
$x_1, x_2, \cdots, x_p$ d'effectifs $n_1, n_2, \ldots , n_p$<br>
Soit $Y$ une variable <span class="text-red"><strong>quantitative</strong></span> de moyenne $\overline{y}$ et 
$\overline{y_{i} }$ la moyenne conditionnelle de $Y$ pour $X=x_i$.<br>
Le <span class="text-red"><strong>rapport de corrélation empirique</strong></span> est 

$$
\eta^2_{Y|X} = \frac{\sum_{i=1}^p n_i(\overline{y_i}-\overline{y})^2}{n\sigma_Y^2}
$$

</div>

---
title: "Rapport de corrélation"
level: 3
---

# Rapport de corrélation

<div class="block-defn">
<div class="block-title">Définition</div>

Si on note $\sigma_i$ la variance conditionnelle de $Y$ pour chaque modalité de $X$, on a

$$
\sigma^2_Y = \frac{1}{n}\sum_{i=1}^p n_y(\overline{y_i}-\overline{y})^2 + \frac{1}{n}\sum_{i=1}^p n_i \sigma_i^2
$$

Et on décompose la variance de $Y$ en deux termes

- $\frac{1}{n}\sum_{i=1}^p n_y(\overline{y_i}-\overline{y})^2$ est la <span class="text-red"><strong>variance inter-modalités</strong></span>
- $\frac{1}{n}\sum_{i=1}^p n_i \sigma_i^2$ est la <span class="text-red"><strong>variance intra-modalités</strong></span> (variance résiduelle)

</div>

---
title: "Rapport de corrélation"
level: 3
---

# Rapport de corrélation

<div class="block-prop">
<div class="block-title">Proposition</div>

- <span class="text-red"><strong>$\eta^2_{Y|X} = 1$</strong></span> signifie que 
$$
\frac{1}{n}\sum_{i=1}^p n_i \sigma_i^2 = 0
$$
donc              $\sigma_i = 0, \ \forall i = 1,\ldots, p$             $\Longrightarrow$ à l'intérieur de chaque modalité $x_i$ les valeurs de $Y$ sont toutes identiques.
- <span class="text-red"><strong>$\eta^2_{Y|X} = 0$</strong></span> $\Longrightarrow$ toutes les moyennes conditionnelles sont égales :              $\overline{y_1}=\overline{y_2}=\cdots=\overline{y_p}$

</div>

---
title: "Deux variables qualitatives"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# Deux variables qualitatives

---
title: "Deux variables qualitatives"
level: 3
---

# Deux variables qualitatives

<div class="block-defn">
<div class="block-title">Tableau de contingence</div>

Si $X$ et $Y$ sont deux variables <span class="text-red"><strong>qualitatives</strong></span> à $r$ et $s$ catégories respectivement, on définit le <span class="text-red"><strong>tableau de contingence</strong></span> 
le tableau à $r$ lignes et $s$ colonnes où $n_{ij}$ est l'effectif des individus pour lesquelles $X=x_i$ et $Y=y_j$.
<br>
Les <span class="text-red"><strong>effectifs marginaux</strong></span> sont  alors 

$$
\begin{aligned}
\mbox{ pour } i = 1,\ldots r,\ n_{i\bullet} = \sum_{j=1}^s n_{ij}\\
\mbox{ pour } j = 1,\ldots s,\ n_{\bullet j} = \sum_{i=1}^r n_{ij}
\end{aligned}
$$

</div>

---
title: "Coefficient d'association"
level: 3
---

# Coefficient d'association

<div class="block-defn">
<div class="block-title">Définition</div>

Le <span class="text-red"><strong>coefficient d'association</strong></span> entre $X$ et $Y$ est alors

$$
\chi^2 = \sum_{i=1}^r \sum_{j=1}^s \frac{(n_{ij} - \frac{n_{i\bullet}n_{\bullet j} }{n})^2}{\frac{n_{i\bullet}n_{\bullet j} }{n} }
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

Si les deux variables $X$ et $Y$ sont indépendantes, alors $\chi^2 = 0$. On dit que $\chi^2$ mesure <span class="text-red"><strong>l'écart à l'indépendance</strong></span>.

</div>

---
title: "Coefficient d'association de Pearson"
level: 3
---

# Coefficient d'association de Pearson

<div class="block-defn">
<div class="block-title">Définition</div>

Le <span class="text-red"><strong>coefficient d'association de Pearson</strong></span> 

$$
\Phi^2 = \frac{\chi^2}{n}
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

On a :

$$
\Phi^2 \leq \min(s-1; r-1)
$$

Et l'égalité est atteinte en cas de dépendance fonctionnelle entre $X$ et $Y$ : 
dans le tableau de contingence il n'y a qu'un effectif non nul par ligne ou par colonne.

</div>

---
title: "ACP"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# ACP

---
title: "ACP"
level: 3
---

# ACP

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "ACP"
level: 3
---

# ACP

<div class="block-defn">
<div class="block-title">Réduction de dimension</div>

En général le nombre $p$ de variables (ou attributs) par individu peut être trop élevé.<br>
Dans le cas de variables numériques, l'<span class="text-red"><strong>analyse par composantes principales</strong></span> (ACP) permet de faire ressortir 
des combinaisons de variables (des axes) qui permettent de distinguer les individus.<br>
Géométriquement, il s'agit de trouver un sous-espace vectoriel de faible dimension 
sur lequel les projections des individus sont à distance maximale.

</div>

---
title: "Notations"
level: 3
---

# Notations

<div class="block-defn">
<div class="block-title"></div>

- $X$ est la matrice $n\times p$ des <span class="text-red"><strong>observations</strong></span>
- $x^1,x^2,\ldots, x^p$ sont les colonnes de $X$, donc les <span class="text-red"><strong>variables</strong></span> ($\mathbb{R}^n$)
- $e_1, e_2, \ldots e_n$ sont les lignes de $X$, donc les <span class="text-red"><strong>individus</strong></span> ($\mathbb{R}^p$)
- $\mathbf{g} = (\overline{x^1}, \overline{x^2}, \ldots, \overline{x^p})$ est le vecteur des              moyennes arithmétiques
- $D = \frac{1}{n}I_n$ est la matrice des poids (cas uniforme)

</div>

---
title: "Notation"
level: 3
---

# Notation

<div class="block-defn">
<div class="block-title">Rappels</div>

- $\mathbf{g} = \frac{1}{n} \mathbf{1}^T X$
- $Y$, le <span class="text-red"><strong>tableau centré</strong></span> associé à $X$, est donné par l'opération de centrage :             
$$
Y = \left(I_n - \frac{1}{n} \mathbf{1}\cdot\mathbf{1}^T\right) X
$$

- $Z$, le <span class="text-red"><strong>tableau des données centrées--réduites</strong></span> est 
$$
Z = YD_{1/s}
$$
où sur la diagonale de $D_{1/s}$              on trouve les écart-types de chaque variable.

</div>

---
title: "Relations"
level: 3
---

# Relations

<div class="block-defn">
<div class="block-title">Opérations matricielles</div>

- $V$, la <span class="text-red"><strong>matrice de variance-covariance</strong></span> est             
$$
V = Y^TD Y
$$

- $R$, la <span class="text-red"><strong>matrice des corrélations linéaires</strong></span> est             
$$
R = D_{1/s} Y D_{1/s} = Z^T D Z
$$

</div>

---
title: "Espace des individus et des variables"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# Espace des individus et des variables

---
title: "Espace des individus"
level: 3
---

# Espace des individus

<div class="block-defn">
<div class="block-title">Définition</div>

Chaque individu $e_i$ est considéré comme un point de $\mathbb{R}^p$ qui est appelé l'<span class="text-red"><strong>espace des individus</strong></span>.<br>
L'ensemble des $n$ individus forme un nuage de points dans $\mathbb{R}^p$ et $\mathbf{g}$ est son centre de gravité.<br>
On munit cet espace d'une structure euclidienne via le produit scalaire suivant 

$$
<e_i, e_j> = e_i^T D_{1/s^2} e_j
$$

qui correspond à utiliser la distance pondérée suivante 

$$
d(e_i,e_j) = \| e_i-e_j\| = \sqrt{(e_i-e_j)^T D_{1/s^2} (e_j-e_j)}
$$

</div>

---
title: "Inertie"
level: 3
---

# Inertie

<div class="block-defn">
<div class="block-title">Définition</div>

L'<span class="text-red"><strong>inertie totale</strong></span> du nuage de points est la moyenne des carrés des distances des points au centre de gravité :

$$
I_g = \sum_{i=1}^n \frac{1}{n}\| e_i-\mathbf{g}\|^2
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

L'inertie totale est la <span class="text-red"><strong>trace</strong></span> de la matrice $VD_{1/s^2}$

</div>

---
title: "Espace des variables"
level: 3
---

# Espace des variables

<div class="block-defn">
<div class="block-title">Définition</div>

Chaque variable $x^j$ est un vecteur de $\mathbb{R}^n$ appelé <span class="text-red"><strong>espace des variables</strong></span>.

</div>

<div class="block-defn">
<div class="block-title">Définition</div>

La structure euclidienne de l'espace des variables est donnée par le produit scalaire

$$
<x^j , x^k> = (x^j)^T D x^k = \sum_{i=1}^n \frac{1}{n} x^j_ix^k_i
$$

où $D$ est la matrice des poids.

</div>

---
title: "Espace des variables"
level: 3
---

# Espace des variables

<div class="block-prop">
<div class="block-title">Proposition</div>

Si les variables sont centrées alors 

- $<x^j , x^k> = s_{ij}$ la covariance des deux variables
- $\| x^j\|_D= \sqrt{<x^j , x^j>}$ est l'écart type de la variable $x^j$
- l'angle $\theta_{ij}$ entre les deux variables est donné par             
$$
\cos(\theta_{ij}) = \frac{<x^j ; x^k>}{\|x^j\| \|x^k\|}
$$
qui est le coefficient de corrélation linéaire.

</div>

---
title: "Liens entre espaces"
level: 3
---

# Liens entre espaces

<div class="block-defn">
<div class="block-title">Remarque 1</div>

A chaque variable $x^j$ correspond 

- un <span class="text-red"><strong>vecteur</strong></span> de l'espace des variables
- un <span class="text-red"><strong>axe</strong></span> (le $j$-ème) de l'espace des individus

</div>

<div class="block-defn">
<div class="block-title">Remarque 2</div>

A chaque individu $e_i$ correspond 

- un <span class="text-red"><strong>vecteur</strong></span> de l'espace des individus
- un <span class="text-red"><strong>axe</strong></span> (le $i$-ème) de l'espace des variables

</div>

---
title: "Composante"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# Composante

---
title: "Composante"
level: 3
---

# Composante

<div class="block-defn">
<div class="block-title">Définition</div>

Si on prend un vecteur unitaire $\mathbf{a}$ de l'espace des individus,
la projection orthogonale sur l'axe dirigé par $\mathbf{a}$ associe à 
chaque individu $e_i$ la coordonnée $c_i$ de sa projection :

$$
c_i = < \mathbf{a}, e_i > = e_i^T D_{1/s^2} \mathbf{a}
$$

Le vecteur 

$$
\mathbf{c} = \begin{pmatrix}
c_1\\ c_2 \\ \vdots \\ c_n
\end{pmatrix}
$$

est une nouvelle variable appelée <span class="text-red"><strong>composante</strong></span> selon $\mathbf{a}$

</div>

---
title: "Composante"
level: 3
---

# Composante

<div class="block-prop">
<div class="block-title">Proposition</div>

Si on pose $\mathbf{u} = D_{1/s^2} \mathbf{a}$

$$
\mathbf{c} = X D_{1/s^2} \mathbf{a} = X \mathbf{u} = \sum_{j=1}^p x^ju_j
$$

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

A la composante $\mathbf{c}$ sont associés trois notions mathématiques:

- un <span class="text-red"><strong>axe</strong></span> de l'espace des individus dirigé par $\mathbf{a}$
- un vecteur $\mathbf{c}$ de l'espace des variables : la <span class="text-red"><strong>composante</strong></span>
- une forme linéaire $\mathbf{u}$ sur l'espace des individus appelé <span class="text-red"><strong>facteur</strong></span>

</div>

---
title: "Variance"
level: 3
---

# Variance

<div class="block-prop">
<div class="block-title">Proposition</div>

La variance de $\mathbf{c}$ est 

$$
Var(\mathbf{c}) = \sigma^2_c= \mathbf{u}^TV \mathbf{u}
$$

</div>

---
title: "Analyse"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# Analyse

---
title: "Projection"
level: 3
---

# Projection

<div class="block-defn">
<div class="block-title">Principe</div>

On doit choisir dans l'espace des individus, un sous espace de dimension faible
sur lequel on projette (orthogonalement) les individus de façon à ce que :

la moyenne des carrés des distances entre projetés soit la plus grande possible

En d'autres termes

l'inertie du nuage projeté doit être maximale

</div>

---
title: "Axe principal"
level: 3
---

# Axe principal

<div class="block-prop">
<div class="block-title">Proposition</div>

On cherche une droite dirigée par $\mathbf{a}\in\mathbb{R}^n$ unitaire, passant par 
$\mathbf{g}$ qui maximise l'intertie du nuage projeté qui s'écrit :

$$
I_a = \frac{\mathbf{a}^TD_{1/s^2}VD_{1/s^2}\mathbf{a} }{\mathbf{a}^TD_{1/s^2}\mathbf{a} }
$$

On peut prouver qu'alors $\mathbf{a}$ doit être une valeur propre de $VD_{1/s^2}$

</div>

<div class="block-defn">
<div class="block-title">Définition</div>

On appelle <span class="text-red"><strong>axes principaux d'inertie</strong></span> les vecteurs propres de $VD_{1/s^2}$ de norme 1.

</div>

---
title: "Facteur principal"
level: 3
---

# Facteur principal

<div class="block-defn">
<div class="block-title">Définition</div>

A l'axe principal $\mathbf{a}$ on peut associer le <span class="text-red"><strong>facteur principal</strong></span> $\mathbf{v}\in\mathbb{R}^p$ 
dont les coefficients donnent une combinaison linéaire des variables descriptives $x^1, x^2,\ldots, x^p$.

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

Un facteur principal est un vecteur propre de $D_{1/s^2}V$

</div>

---
title: "Composante principale"
level: 3
---

# Composante principale

<div class="block-defn">
<div class="block-title">Définition</div>

Les <span class="text-red"><strong>composantes principales</strong></span> sont les variables $\mathbf{c_j}\in\mathbb{R}^n$ définies par les facteurs principaux

$$
c_j = X u_j
$$

On rappelle que la $i$-ème coordonnée de $c_j$ est la coordonnées de la projection de l'individu $e_i$ sur l'axe prinicpal $a_j$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

La variance de la composante principale est égale à la valeur propre $\lambda$ de l'axe principal associé.
<br>
Les vecteurs $c_j$ sont orthogonaux entre eux.

</div>

---
title: "Objectif de ACP"
level: 3
---

# Objectif de ACP

<div class="block-defn">
<div class="block-title">Fonctionnement</div>

1. On calcule les valeurs propres de $D_{1/s^2}V$ et les vecteurs propres associés
2. On prend les $k$ valeurs propres plus grandes
3. On trouve $k$ facteurs principaux $u_1, \ldots, u_k$
4. On en déduit les composantes principales $c_i = X u_i$

</div>

---
title: "Interprétation des résultats"
level: 2
class: section-slide
---

<div class="section-kicker">1. Description bidimensionnelle</div>

# Interprétation des résultats

---
title: "Pourcentage d'inertie"
level: 3
---

# Pourcentage d'inertie

<div class="block-defn">
<div class="block-title">Fonctionnement</div>

Pour une bonne ACP il faut choisir la bonne
valeur de $k$ c'est à dire le nombre de composantes 
principales de la projection.<br>
Pour cela on peut associer à chaque axe principal un 
<span class="text-red"><strong>pourcentage d'inertie</strong></span> associé aux $k$ plus grandes valeurs propres :

$$
\frac{\lambda_1 + \lambda_2+ \cdots + \lambda_k}{\mathbf{I}_g}
$$

</div>

---
title: "Pourcentage d'inertie"
level: 3
---

# Pourcentage d'inertie

<div class="block-ex">
<div class="block-title"></div>

Si par exemple on a 

$$
\frac{\lambda_1 + \lambda_2}{\mathbf{I}_g} = 0,9
$$

cela signifie que le nuage de points en $p$ dimensions
est quasiment aplati sur un plan (2 dimensions) et donc la projection 
du nuage sur ce plan (dirigé par les deux premièrs axes principaux)
est <span class="text-red"><strong>fidèle</strong></span>.

</div>

---
title: "Deux premiers axes"
level: 3
---

# Deux premiers axes

<div class="block-defn">
<div class="block-title">Définition</div>

On appelle <span class="text-red"><strong>premier plan principal</strong></span>, le plan de l'espace
des individus défini par les deux premiers axes principaux.

</div>

<div class="block-defn">
<div class="block-title">Projection sur les axes</div>

La projection des individus sur le premier 
plan principal permet de distinguer des tendances et opposer des
groupes d'individus.

</div>

---
title: "Deux premières composantes"
level: 3
---

# Deux premières composantes

<div class="block-defn">
<div class="block-title">Cercle des corrélations</div>

Si $\mathbf{c_1}$ et $\mathbf{c_2}$ sont les deux
premières composantes principales, on synthétise les corrélations 
entre les variables $x^j$ et les composantes par un 
<span class="text-red"><strong>cercle des corrélations</strong></span> :<br>
On associe à chaque variable $x^j$ le point 

$$
( r(x^j, \mathbf{c_1}); r(x^j, \mathbf{c_2}))
$$

</div>

---
title: "Variables passives"
level: 3
---

# Variables passives

<div class="block-defn">
<div class="block-title">Principe</div>

On peut mettre de côté dans le tableau $X$
certaine variables, dites <span class="text-red"><strong>passives</strong></span> qui
sont ignorées dans l'ACP.<br>
Ensuite on peut utiliser ces variables passives pour 
étudier si les tendances analysées dans le plan principal 
sont liées ou pas à ces variables.

</div>

---
title: "Mise en pratique en R"
level: 3
---

# Mise en pratique en R

<div class="block-ex">
<div class="block-title">d'après Husson et al.</div>

Résultats athlètes du décathlon à deux meetings en 2014

- 41 observations, mais certains athlètes apparaissent deux fois, une par meeting (minuscule et majuscule)
- 14 variables :                 

1. - les résultats à chacune des 10 épreuves - le classement - le nombre de points - una var qualitative qui indique le meeting (JO/Dacastar)

</div>

---
title: "Matrice des corrélations"
level: 3
---

# Matrice des corrélations

{
decath <- read.table("https://r-stat-sc-donnees.github.io/decathlon.csv", 
sep = ";", dec = ".", header = TRUE, row.names = 1,
check.names = FALSE)}

<img src="/assets/correlations.png" class="mx-auto max-h-72 rounded-lg" />

---
title: "Calcul de l'ACP"
level: 3
---

# Calcul de l'ACP

{
library(FactoMineR)<br>
res.pca <- PCA(decath, quanti.sup = 11:12, quali.sup = 13)}
barplot(res.pca$eig[,2],names=paste("Axe",1:nrow(res.pca$eig)))

<img src="/assets/inertie.png" class="mx-auto max-h-72 rounded-lg" />

---
title: "Plan principal"
level: 3
---

# Plan principal

<img src="/assets/Individus.png" class="mx-auto max-h-72 rounded-lg" />

---
title: "Améliorer la lisibilité"
level: 3
---

# Améliorer la lisibilité

<img src="/assets/individusQuali.png" class="mx-auto max-h-72 rounded-lg" />

---
title: "Cercle des corrélations"
level: 3
---

# Cercle des corrélations

<img src="/assets/CercleCorrelation.png" class="mx-auto max-h-72 rounded-lg" />

---
title: "Régression Linéaire"
level: 1
---

# Analyse de Données Multivariées

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 3 : Analyse de Données Multivariées</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '2.'">
    <h3>2. Régression Linéaire</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Ajustement linéaire"
level: 2
class: section-slide
---

<div class="section-kicker">2. Régression Linéaire</div>

# Ajustement linéaire

---
title: "Ajustement linéaire"
level: 3
---

# Ajustement linéaire

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "Ajustement linéaire"
level: 3
---

# Ajustement linéaire

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $(X,Y)$ un couple de variables aléatoires réelles. <br>
Chercher un <span class="text-red"><strong>ajustement linéaire</strong></span> consiste à chercher un fonction affine qui exprime $Y$ en fonction de $X$ :

$$
Y = b_0 + b_1X
$$

où $b_0$ et $b_1$ sont deux nombres réels à déterminer.

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

En général il n'y a pas d'ajustement exact.<br> Mais on peut chercher la meilleure approximation de $Y$ par une fonction affine de $X$.

</div>

---
title: "Méthode des moindres carrés"
level: 3
---

# Méthode des moindres carrés

\begin{block}
{Principe}
Soit $(x_1, y_1), (x_2, y_2), \ldots (x_n, y_n)$ les valeurs prises par le couple $(X,Y)$ sur la population, alors pour chaque couple $(b_0, b_1)$ de réels on peut évaluer 

$$
d(b_0, b_1) = \sum_{k=1}^n (y_k - b_0 - b_1x_k)^2
$$

Cette fonction de deux variables a un minimum global en $(\beta_0, \beta_1)$ :

$$
d(\beta_0, \beta_1) = \min_{\mathbb{R}^2} d(b_0, b_1)
$$

\end{block}

---
title: "Dans le langage du ML"
level: 3
---

# Dans le langage du ML

<div class="block-defn">
<div class="block-title">Terminologie ML</div>

Pour le Machine Learning la méthode des moindres carrés est un exemple d'apprentissage supervisé où :

- la variable $X$ représente les <span class="text-red"><strong>features</strong></span> ou <span class="text-red"><strong>variables explicatives</strong></span>
- la variable $Y$ est la <span class="text-red"><strong>variable à expliquer</strong></span> ou <span class="text-red"><strong>variable cible</strong></span>
- le modèle $Y = b_0 + b_1X$ est le <span class="text-red"><strong>modèle de régression linéaire</strong></span> ; les coefficients $b_0$ et $b_1$ sont les <span class="text-red"><strong>paramètres</strong></span> du modèle à apprendre
- la fonction de coût $d(b_0, b_1)$ est la <span class="text-red"><strong>fonction de perte</strong></span> (ou Loss Function) à minimiser lors de l'apprentissage
- Les couples $(x_1, y_1), (x_2, y_2), \ldots (x_n, y_n)$ sont les <span class="text-red"><strong>données d'entraînement</strong></span>

</div>

---
title: "Droite de régression linéaire"
level: 3
---

# Droite de régression linéaire

<div class="block-defn">
<div class="block-title">Définition</div>

La droite d'équation

$$
y = \beta_0 + \beta_1x
$$

s'appelle la droite de régression linéaire.

</div>

<div class="block-defn">
<div class="block-title">Propriétés</div>

La droite de régression linéaire est la droite qui minimise le carré de la distance verticale entre les points du nuage et cette droite.

</div>

---
title: "Exemple"
level: 3
---

# Exemple

<img src="/assets/residu.png
" class="mx-auto max-h-72 rounded-lg" />
<p class="text-xs text-muted text-center">Exemple de droite de régression linéaire</p>

---
title: "Droite de régression linéaire"
level: 3
---

# Droite de régression linéaire

<div class="block-prop">
<div class="block-title">Proposition</div>

On a 

$$
\beta_1 = \frac{Cov(X,Y)}{\sigma^2(X)}
$$

et 

$$
\beta_0 = \mu(Y) - \beta_1 \mu(X)
$$

</div>

---
title: "Droite de régression linéaire"
level: 3
---

# Droite de régression linéaire

<div class="block-defn">
<div class="block-title">Remarques</div>

- $\beta_1$ est la pente de la droite
- $\beta_0$ l'intersection avec l'axe des $y$ (`intercept` dans `R`)
- la droite de régression linéaire passe par le centre de gravité du nuage

</div>

---
title: "Régression linéaire simple"
level: 2
class: section-slide
---

<div class="section-kicker">2. Régression Linéaire</div>

# Régression linéaire simple

---
title: "Modèle de Régression Linéaire Simple"
level: 3
---

# Modèle de Régression Linéaire Simple

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $((X_1, Y_1), (X_2, Y_2), \ldots, (X_n, Y_n))$ un échantillon aléatoire de variables bidimensionnelles.<br>
Le <span class="text-red"><strong>modèle de régression linéaire simple</strong></span> consiste à supposer le lien suivant :

$$
Y_i = \beta_0 + \beta_1X_i + \varepsilon_i\ \mbox{ où } i=1,\ldots, n
$$

avec

- $\beta_0$ et $\beta_1$ sont inconnus mais fixes
- les $\varepsilon_i$ sont des v.a. indépendantes, suivant une loi normale centrée de même variance inconnue $\sigma^2$.

</div>

---
title: "Modèle de Régression Linéaire Simple"
level: 3
---

# Modèle de Régression Linéaire Simple

<div class="block-defn">
<div class="block-title">Remarques</div>

- il faudra <span class="text-red"><strong>estimer</strong></span> $\beta_0$ et $\beta_1$ et leur trouver des intervalles de confiance.
- il faudra estimer $\sigma^2$ qui s'appelle la <span class="text-red"><strong>variance résiduelle</strong></span> de $Y$ et lui trouver un intervalle de confiance.

</div>

---
title: "Estimateurs de $\beta_0$ et $\beta_1$"
level: 3
---

# Estimateurs de $\beta_0$ et $\beta_1$

<div class="block-defn">
<div class="block-title">Proposition</div>

On appelle $B_0$ et $B_1$ les variables aléatoires qui consistent à calculer sur un échantillon $((x_1, y_1), (x_2, y_2), \ldots,(x_n,y_n))$ les coefficients estimés $\hat{\beta}_0, \hat{\beta}_1$ de la droite de régression linéaire sur cet échantillon.<br>
Alors 

$$
E(B_0)=\beta_0 \mbox{ et } E(B_1)=\beta_1
$$

C'est à dire que $\hat{\beta}_0, \hat{\beta}_1$ sont des estimateurs ponctuels sans biais de  $\beta_0, \beta_1$

</div>

---
title: "Estimateurs de $\sigma^2$"
level: 3
---

# Estimateurs de $\sigma^2$

<div class="block-defn">
<div class="block-title">Proposition</div>

L'estimateur ponctuel de la variance résiduelle $\sigma^2$ est donné par la quantité suivante

$$
s_R^2 = \frac{1}{n-2}\sum_{i=1}^n (y_i-\hat{\beta}_0 - \hat{\beta}_1x_i)^2
$$

Cet estimateur est sans biais.

</div>

---
title: "Estimateurs de la variance de $\beta_1$"
level: 3
---

# Estimateurs de la variance de $\beta_1$

<div class="block-defn">
<div class="block-title">Proposition</div>

Un estimateur de la variance de $\beta_1$ est donné par 

$$
S_{B_1}^2 = \frac{S^2_R}{nV(X)}
$$

où $V(X)$ est l'estimateur de la variance de $X$.<br>
De plus la variable aléatoire

$$
T_{B_1}=\frac{B_1-\beta_1}{S_{B_1} }
$$

suit une loi de Student $St(n-2)$.

</div>

---
title: "Estimateurs de la variance de $\beta_0$"
level: 3
---

# Estimateurs de la variance de $\beta_0$

<div class="block-defn">
<div class="block-title">Proposition</div>

Un estimateur de la variance de $\beta_0$ est donné par la quantité suivante

$$
S_{B_0}^2 = S^2_R\left(\frac{1}{n}+\frac{\overline{X}^2}{nV(X)}\right)
$$

De plus la variable aléatoire

$$
T_{B_0}=\frac{B_0-\beta_0}{S_{B_0} }
$$

suit une loi de Student $St(n-2)$.

</div>

---
title: "Intervalles de confiance"
level: 3
---

# Intervalles de confiance

<div class="block-defn">
<div class="block-title">Proposition</div>

Au risque $\alpha$, un intervalle de confiance pour $\beta_1$ est donné par 

$$
[\hat{\beta_1}-tS_{B_1},\ \  \hat{\beta_1}+tS_{B_1}]
$$

et pour $\beta_0$ l'intervalle de confiance est

$$
[\hat{\beta_0}-tS_{B_0},\ \  \hat{\beta_0}+tS_{B_0}]
$$

où $t$ est tel que 

$$
P(|T| < t) = \alpha, \ \mbox{ avec } T\leadsto{St(n-2)}
$$

</div>

---
title: "Tests d'hypothèses sur la pente"
level: 3
---

# Tests d'hypothèses sur la pente

\begin{block}
{Test bilatéral}

1. Hypothèses : ${\cal H}_0 : \beta_1 = 0$ et ${\cal H}_1 : \beta_1 \neq 0$
2. Variable de décision : $T_{B_1} = \frac{B_1}{S_{B_1} }$ ; si ${\cal H}_0$ est vraie alors $T_{B_1}$ suit la loi de Student $St(n-2)$
3. Soit $\alpha$ fixé, alors la zone de rejet est $W = ]-\infty, t[\cup]t, +\infty[$ où $P(|T_{B_1}|\geq t) = \alpha$
4. Conclusion : si $\frac{\hat{\beta}_1}{s_{B_1} } \in W$ alors le test est significatif et l'on doit rejeter ${\cal H}_0$. Sinon on garde ${\cal H}_0$ en courant un risque de seconde espèce.

\end{block}

---
title: "Tests d'hypothèses sur $\beta_0$"
level: 3
---

# Tests d'hypothèses sur $\beta_0$

\begin{block}
{Test bilatéral}

1. Hypothèses : ${\cal H}_0 : \beta_0 = 0$ et ${\cal H}_1 : \beta_0 \neq 0$
2. Variable de décision : $T_{B_0} = \frac{B_0}{S_{B_0} }$ ; si ${\cal H}_0$ est vraie alors $T_{B_0}$ suit la loi de Student $St(n-2)$
3. Soit $\alpha$ fixé, alors la zone de rejet est $W = ]-\infty, t[\cup]t, +\infty[$ où $P(|T_{B_0}|\geq t) = \alpha$
4. Conclusion : si $\frac{\hat{\beta}_0}{s_{B_0} } \in W$ alors le test est significatif et l'on doit rejeter ${\cal H}_0$. Sinon on garde ${\cal H}_0$ en courant un risque de seconde espèce.

\end{block}

---
title: "Régression Multiple"
level: 2
class: section-slide
---

<div class="section-kicker">2. Régression Linéaire</div>

# Régression Multiple

---
title: "Modèle de Régression Linéaire Multiple"
level: 3
---

# Modèle de Régression Linéaire Multiple

Au lieu de n'avoir qu'une seule variable explicative $X$, on en a plusieurs $X_1, X_2, \ldots, X_p$. Mais on cherche toujours à expliquer une seule variable cible $Y$ par un modèle linéaire.

---
title: "Modèle de Régression Linéaire Multiple"
level: 3
---

# Modèle de Régression Linéaire Multiple

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $((X_{1,1}, X_{1,2}, \ldots, X_{1,p}, Y_1), \ldots, (X_{n,1}, X_{n,2}, \ldots, X_{n,p}, Y_n))$ un échantillon aléatoire de variables aléatoires $(p+1)$-dimensionnelles.<br>
Le <span class="text-red"><strong>modèle de régression linéaire multiple</strong></span> consiste à supposer le lien suivant :

$$
Y_i = \theta_0 + \theta_1X_{i,1} + \theta_2X_{i,2} + \ldots + \theta_pX_{i,p} + \varepsilon_i\ \mbox{ où } i=1,\ldots, n
$$

avec

- $\theta_0, \theta_1, \ldots, \theta_p$ sont les paramètres du modèle à apprendre
- les $\varepsilon_i$ sont des v.a. indépendantes, suivant une loi normale centrée de même variance inconnue $\sigma^2$.

</div>

---
title: "Notations"
level: 3
---

# Notations

On note 

- $X = (x_{ij})$ la matrice des variables explicatives, de taille $n\times p$, contient les données d'entraînement
- $Y = (y_i)$ le vecteur colonne des variables cibles, de taille $n\times 1$ contient les étiquettes associées aux données d'entraînement
- $\Theta$ le vecteur colonne des paramètres du modèle, $\Theta = (\theta_0, \theta_1, \ldots, \theta_p)^T$ de taille $(p+1)\times 1$
- La fonction de coût est obtenue en comparant les données réelles $y_i$ avec les prédictions du modèle en utilisant le LMS         
$$
{\cal L}(\Theta) = \frac{1}{2} \sum_{i=1}^n (y_i - \theta_0 - \theta_1x_{i,1} - \ldots - \theta_px_{i,p})^2
$$

---
title: "Notation Matricielle"
level: 3
---

# Notation Matricielle

<div class="block-defn">
<div class="block-title">Régression linéaire</div>

Si on ajoute à la matrice $X$ une colonne de 1, et si on pose $X_i = (1, x_{i,1}, x_{i,2}, \ldots, x_{i,p})$  alors le modèle de régression linéaire devient :

$$
Y = X\Theta + \varepsilon
$$

où $\varepsilon$ est le vecteur colonne des erreurs.<br>
Et la fonction de coût s'écrit

$$
{\cal L}(\Theta) = \frac{1}{2} \sum_{i=1}^n (y_i - X_i\Theta)^2 = \frac{1}{2} (Y - X\Theta)^T (Y - X\Theta)
$$

</div>

---
title: "Optimisation par Moindres Carrés (LMS)"
level: 3
---

# Optimisation par Moindres Carrés (LMS)

<div class="block-prop">
<div class="block-title">Proposition</div>

La fonction de coût ${\cal L}(\Theta)$ est minimale pour 

$$
\hat{\Theta} = (X^TX)^{-1}X^TY
$$

</div>

---
title: "Remarques"
level: 3
---

# Remarques

<div class="block-defn">
<div class="block-title">Remarques</div>

- L'estimateur $\hat{\Theta}$ est un estimateur sans biais de $\Theta$
- La variance de l'estimateur est donnée par              
$$
Var(\hat{\Theta}) = \sigma^2 (X^TX)^{-1}
$$

- On peut construire des intervalles de confiance et faire des tests d'hypothèses sur chaque paramètre $\theta_j$ de la même manière que pour la régression linéaire simple.

</div>

---
title: "Optimisation par gradient"
level: 3
---

# Optimisation par gradient

<div class="block-defn">
<div class="block-title">Gradient Descendant</div>

Une autre méthode pour minimiser la fonction de coût est d'utiliser la <span class="text-red"><strong>méthode du gradient</strong></span>.<br>
Le gradient de la fonction de coût est donné par 

$$
\nabla_{\Theta} {\cal L}(\Theta) = - X^T (Y - X\Theta)
$$

La mise à jour des paramètres s'effectue selon la règle suivante :

$$
\Theta := \Theta - \alpha \nabla_{\Theta} {\cal L}(\Theta)
$$

où $\alpha$ est le <span class="text-red"><strong>taux d'apprentissage</strong></span> (learning rate).

</div>

---
title: "Principe de la méthode du gradient"
level: 3
---

# Principe de la méthode du gradient

On construit une <span class="text-red"><strong>suite</strong></span> de paramètres $(\Theta^{(k)})$ tels que

$$
\Theta^{(k+1)} = \Theta^{(k)} - \alpha \nabla_{\Theta} {\cal L}(\Theta^{(k)})
$$

où pour chaque $j=0,1,\ldots,p$ on a

$$
\theta_j^{(k+1)} = \theta_j^{(k)} + \alpha \sum_{i=1}^n (y_i - X_i\Theta^{(k)}) x_{i,j}
$$

avec un $\Theta^{(0)}$ initial choisi aléatoirement.<br>
On arrête l'algorithme lorsque la différence entre deux itérations successives est suffisamment petite :

$$
||\Theta^{(k+1)} - \Theta^{(k)}|| < \varepsilon
$$

---
title: "Graphiquement"
level: 3
---

# Graphiquement

<img src="/assets/descente.png" class="mx-auto max-h-72 rounded-lg" />
<p class="text-xs text-muted text-center">Illustration de la méthode de descente du gradient</p>

---
title: "Maximum de vraisemblance"
level: 2
class: section-slide
---

<div class="section-kicker">2. Régression Linéaire</div>

# Maximum de vraisemblance

---
title: "Fonction de Vraisemblance"
level: 3
---

# Fonction de Vraisemblance

<div class="block-defn">
<div class="block-title">Fonction de vraisemblance</div>

Dans l'hypothèse où les liens entre les échantillons probabilistes est $Y = X\Theta + \varepsilon$ avec $\varepsilon \sim {\cal N}(0, \sigma^2I)$, alors  la loi de $Y_i$ sachant $X_i$ est,

$$
Y_i | X_i \sim {\cal N}(X_i\Theta, \sigma^2)
$$

La <span class="text-red"><strong>fonction de vraisemblance</strong></span> (likelihood function) est donnée par

$$
\begin{aligned}
L(\Theta) &= P(Y | X; \Theta) \\
&= \prod_{i=1}^n P(Y_i | X_i; \Theta) \\
&= \prod_{i=1}^n \frac{1}{\sqrt{2\pi}\sigma} \exp\left(-\frac{(y_i - X_i\Theta)^2}{2\sigma^2}\right)
\end{aligned}
$$

L'estimateur du maximum de vraisemblance de $\Theta$ est obtenu en maximisant $L(\Theta)$, ce qui revient à minimiser la fonction de coût.

</div>

---
title: "Maximum de vraisemblance"
level: 3
---

# Maximum de vraisemblance

<div class="block-defn">
<div class="block-title">Remarque</div>

Le choix du paramètre $\Theta$ est logiquement celui qui maximise la fonction de vraisemblance, c'est à dire celui qui permet le mieux de prédire $Y$ à partir de $X$.<br>
Au lieu de maximiser $L$ on préfère maximiser son logarithme, la <span class="text-red"><strong>log-vraisemblance</strong></span> :

$$
\begin{aligned}
\ell(\Theta) &= \ln L(\Theta) \\
&= \sum_{i=1}^n \ln\left(\frac
{1}{\sqrt{2\pi}\sigma} \exp\left(-\frac{(y_i - X_i\Theta)^2}{2\sigma^2}\right)\right)
\end{aligned}
$$

</div>

---
title: "Maximum de vraisemblance"
level: 3
---

# Maximum de vraisemblance

<div class="block-defn">
<div class="block-title">Calcul</div>

En développant on trouve 

$$
\ell(\Theta) = -\frac{n}{2}\ln(2\pi) - n\ln(\sigma) - \frac{1}{2\sigma^2} \sum_{i=1}^n (y_i - X_i\Theta)^2
$$

La maximisation de $\ell(\Theta)$ revient donc à minimiser la somme des carrés des erreurs 

$$
\frac{1}{2}\sum_{i=1}^n (y_i - X_i\Theta)^2
$$

qui est exactement la fonction de coût utilisée dans la méthode des moindres carrés.

</div>

---
title: "Exemple avec R"
level: 3
---

# Exemple avec R

<img src="/assets/R_lineaire.png" class="mx-auto max-h-72 rounded-lg" />
<img src="/assets/R_lin_summary.png" class="mx-auto max-h-72 rounded-lg" />

---
title: "Régression logistique"
level: 2
class: section-slide
---

<div class="section-kicker">2. Régression Linéaire</div>

# Régression logistique

---
title: "Régression logistique"
level: 3
---

# Régression logistique

<div class="block-defn">
<div class="block-title">Définition</div>

La régression logistique est une méthode de classification supervisée qui permet de prédire la probabilité qu'une observation appartienne à une certaine classe en fonction de ses caractéristiques.

</div>

<div class="block-defn">
<div class="block-title">Modèle</div>

Pour une variable cible binaire $Y$ (valeurs 0 ou 1) et un vecteur de caractéristiques $X$, le modèle de régression logistique s'écrit :

$$
P(Y=1 | X) = \frac{1}{1 + e^{-(\theta_0 + \theta_1x_1 + \ldots + \theta_px_p)} }
$$

où $\Theta = (\theta_0, \theta_1, \ldots, \theta_p)$ sont les paramètres du modèle à apprendre.

</div>

---
title: "fonction sigmoïde"
level: 3
---

# fonction sigmoïde

En régression logistique, la fonction sigmoïde est utilisée pour transformer la combinaison linéaire des caractéristiques en une probabilité comprise entre 0 et 1. La fonction sigmoïde est définie par :

$$
S(t) = \frac{1}{1 + e^{-t} }
$$

<img src="/assets/sigmoid.png" class="mx-auto max-h-72 rounded-lg" />
<p class="text-xs text-muted text-center">Fonction sigmoïde</p>

---
title: "Loi de Bernoulli"
level: 3
---

# Loi de Bernoulli

Avec la fonction sigmoïde, le modèle de régression logistique peut être réécrit comme suit :

$$
\begin{aligned}
P(Y=1 | X ; \Theta) &= S(\Theta^T X) \\
P(Y=0 | X ; \Theta) &= 1 - S(\Theta^T X)
\end{aligned}
$$

Donc la variable aléatoire conditionnelle $Y | X$ suit une <span class="text-red"><strong>loi de Bernoulli</strong></span> de paramètre $p = S(\Theta^T X)$.<br>
On peut donc écrire

$$
P(Y=y | X; \Theta) = S(\Theta^T X)^y (1 - S(\theta^T X))^{1-y}
$$

---
title: "Maximum de vraisemblance"
level: 3
---

# Maximum de vraisemblance

Ici encore le principe du maximum de vraisemblance permet de déterminer les paramètres $\Theta$ du modèle en maximisant la vraisemblance des données observées.

<div class="block-defn">
<div class="block-title">Fonction de coût</div>

La fonction de coût utilisée en régression logistique est la <span class="text-red"><strong>log-loss</strong></span> (ou entropie croisée) :

$$
{\cal L}(\Theta) = -\sum_{i=1}^n \left[ y_i \ln(S(\Theta^T X)) + (1 - y_i) \ln(1 - S(\Theta^T X)) \right]
$$

</div>

---
title: "Optimisation par gradient"
level: 3
---

# Optimisation par gradient

Comme pour la régression linéaire multiple, on peut minimiser la fonction de coût en utilisant la méthode de descente du gradient.

$$
\nabla_{\Theta} {\cal L}(\Theta) = \sum_{i=1}^n (S(\Theta^T X_i) - y_i) X_i
$$

La mise à jour des paramètres s'effectue selon la règle suivante :

$$
\theta_j^{(k+1)} := \theta_j^{(k)} + \alpha \sum_{i=1}^n (y_i - S(\Theta^{(k)T} X_i)) x_{i,j}
$$

où $\alpha$ est le taux d'apprentissage.

---
title: "Régression"
level: 1
---

# Analyse de Données Multivariées

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 3 : Analyse de Données Multivariées</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '3.'">
    <h3>3. Régression</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Principes Généraux"
level: 2
class: section-slide
---

<div class="section-kicker">3. Régression</div>

# Principes Généraux

---
title: "Principes Généraux"
level: 3
---

# Principes Généraux

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "Régression"
level: 3
---

# Régression

<div class="block-defn">
<div class="block-title">Définition</div>

La régression est une technique statistique utilisée pour modéliser et analyser la relation $f$ entre une variable dépendante $y$ (ou variable <span class="text-red"><strong>cible</strong></span>) et une ou plusieurs variables indépendantes (ou variables <span class="text-red"><strong>explicatives</strong></span>) $x$.

</div>

<div class="block-defn">
<div class="block-title">Objectif</div>

L'objectif principal de la régression est de trouver le modèle mathématique $f$ (dans une certaine classe de fonctions) qui permet de prédire de la meilleure façon possible la valeur de $y$ en fonction des valeurs de $x$.

</div>

---
title: "Classification"
level: 3
---

# Classification

<div class="block-defn">
<div class="block-title">Définition</div>

Contrairement à la régression qui traite des variables continues, la classification est une technique utilisée pour prédire des catégories ou des classes discrètes.<br>
L'objectif est de déterminer à quelle classe appartient une observation donnée en fonction de ses caractéristiques.

</div>

Cette division n'est pas toujours nette, car certaines techniques de régression peuvent être adaptées pour des tâches de classification (comme la régression logistique). ou les forêts aléatoires.

---
title: "Plusieurs Choix"
level: 3
---

# Plusieurs Choix

<div class="block-defn">
<div class="block-title">Choix</div>

- <span class="text-red"><strong>choix du modèle</strong></span> correspond à la sélection de la forme fonctionnelle de $f$.<br>         Chaque fonction dans sa classe de fonction est caractérisée par des paramètres à estimer à partir des données.
- <span class="text-red"><strong>choix de la fonction de coût</strong></span> qui mesure l'erreur entre les valeurs prédites par le modèle et les valeurs réelles observées dans les données.
- <span class="text-red"><strong>choix de la méthode d'estimation</strong></span> des paramètres du modèle.

</div>

---
title: "Mathématiquement"
level: 3
---

# Mathématiquement

<div class="block-defn">
<div class="block-title">Formellement</div>

Si on appelle $\Theta = (\theta_1, \theta_2, \ldots, \theta_p)$ le vecteur des paramètres du modèle, alors la régression consiste à trouver la meilleure fonction $f_{\hat{\Theta} }(x) = f(x, \hat{\Theta})$ (donc le meilleur paramètre $\hat{\Theta}$) telle que

$$
y \approx f_{\hat{\Theta} }(x)
$$

en minimisant une fonction de coût ${\cal L}(y, f_\Theta(x))$ sur les données d'entraînement.

$$
\hat{\Theta} = \arg\min_{\Theta} {\cal L}(y, f_\Theta(x))
$$

</div>

---
title: "Données d'Entraînement"
level: 3
---

# Données d'Entraînement

<div class="block-defn">
<div class="block-title">Données d'entraînement</div>

On dispose d'un ensemble de <span class="text-red"><strong>données d'entraînement</strong></span> sous la forme d'un ensemble de $n$ observations $(X_i, y_i)$ où $X_i = (x_{i1}, \ldots, x_{ip})$ est le vecteur des caractéristiques (variables explicatives) et $y_i$ est la valeur cible associée.<br>
L'objectif du ML est <span class="text-red"><strong>d'apprendre</strong></span> les paramètres $\Theta$ du modèle de régression pour minimiser la fonction de coût sur ces données.

</div>

<div class="block-defn">
<div class="block-title">Données de test</div>

Comme on veut que l'apprentissage soit généralisable, on évalue la performance du modèle sur un ensemble de <span class="text-red"><strong>données de test</strong></span> distinctes des données d'entraînement.

</div>

---
title: "Fonction de Coût"
level: 3
---

# Fonction de Coût

<div class="block-defn">
<div class="block-title"></div>

- MSE : Mean Square Error est la plus utilisée :             
$$
{\cal L}(\Theta) = \frac{1}{2n} \sum_{i=1}^n (y_i - f_\Theta(X_i))^2
$$

- MAE : Mean Absolute Error             
$$
{\cal L}(\Theta) = \frac{1}{2n} \sum_{i=1}^n |y_i - f_\Theta(X_i)|
$$

- RMSE : Root Mean Square Error             
$$
{\cal L}(\Theta) = \sqrt{\frac{1}{n} \sum_{i=1}^n (y_i - f_\Theta(X_i))^2}
$$
correspond à une norme euclidienne moyenne des erreurs.

</div>

---
title: "Régularisation de la fonction de coût"
level: 3
---

# Régularisation de la fonction de coût

<div class="block-defn">
<div class="block-title">Régularisation</div>

Pour éviter le sur-apprentissage (overfitting), on ajoute souvent un terme de régularisation à la fonction de coût.<br>
Par exemple, pour la régression linéaire, on peut utiliser la régularisation Ridge (L2) ou Lasso (L1) :

- Ridge (L2) :             
$$
{\cal L}(\Theta) = \frac{1}{2n} \sum_{i=1}^n (y_i - f_\Theta(X_i))^2 + \lambda \sum_{j=1}^p \theta_j^2
$$

- Lasso (L1) :             
$$
{\cal L}(\Theta) = \frac{1}{2n} \sum_{i=1}^n (y_i - f_\Theta(X_i))^2 + \lambda \sum_{j=1}^p |\theta_j|
$$

où $\lambda$ est un hyperparamètre qui contrôle la force de la régularisation.

</div>

---
title: "Évaluation du Modèle"
level: 3
---

# Évaluation du Modèle

Une fois le modèle entraîné, il est crucial d'évaluer sa performance sur des données de test pour s'assurer qu'il généralise bien.

<div class="block-defn">
<div class="block-title">Métriques d'évaluation</div>

Pour évaluer la performance du modèle de régression, on utilise des métriques telles que :

- R² (coefficient de détermination) : mesure la proportion de la variance expliquée par le modèle.
- RMSE (Root Mean Square Error) : mesure l'erreur quadratique moyenne entre les valeurs prédites et les valeurs réelles.
- MAE (Mean Absolute Error) : mesure l'erreur absolue moyenne entre les valeurs prédites et les valeurs réelles.

</div>

---
title: "Algorithmes d'estimation des paramètres"
level: 3
---

# Algorithmes d'estimation des paramètres

<div class="block-defn">
<div class="block-title">Méthodes d'optimisation</div>

Pour estimer les paramètres du modèle de régression, on utilise des algorithmes d'optimisation tels que :

- Descente de gradient (Gradient Descent) : itérativement ajuste les paramètres en fonction du gradient de la fonction de coût.
- Méthode des moindres carrés (Least Squares) : trouve une solution analytique pour minimiser la somme des carrés des erreurs.
- Algorithmes d'optimisation avancés : tels que Adam, RMSprop, qui adaptent le taux d'apprentissage pendant l'entraînement.

</div>

---
title: "Revue des Modèles de Régression"
level: 3
---

# Revue des Modèles de Régression

<div class="block-defn">
<div class="block-title">Modèles courants</div>

- Régression linéaire simple et multiple
- Régression polynomiale
- Régression logistique (pour classification binaire)
- Régression Ridge et Lasso (avec régularisation)
- Régression par forêts aléatoires (Random Forest Regression)
- Régression par machines à vecteurs de support (Support Vector Regression)
- Régression par réseaux de neurones (Neural Network Regression)

</div>

---
title: "Exemple de régression polynomiale"
level: 3
---

# Exemple de régression polynomiale

<div class="block-defn">
<div class="block-title">Modèle</div>

La régression polynomiale  permet de modéliser des relations non linéaires entre les variables explicatives et la variable cible.<br>
Le modèle s'écrit :

$$
y = \theta_0 + \theta_1x + \theta_2x^2 + \ldots + \theta_dx^d + \varepsilon
$$

où $d$ est le degré du polynôme.

</div>

<div class="block-defn">
<div class="block-title">Estimation</div>

Les paramètres $\Theta = (\theta_0, \theta_1, \ldots, \theta_d)$ sont estimés en minimisant la fonction de coût (par exemple MSE) à l'aide de la méthode des moindres carrés ou de la descente de gradient.

</div>

---
title: "Graphiquement (degré 2)"
level: 3
---

# Graphiquement (degré 2)

<img src="/assets/reg_poly.png" class="mx-auto max-h-72 rounded-lg" />
<p class="text-xs text-muted text-center">Exemple de régression polynomiale de degré 2</p>

---
title: "Avec R"
level: 3
---

# Avec R

<img src="/assets/R_poly.png" class="mx-auto max-h-72 rounded-lg" />
<img src="/assets/R_summary.png" class="mx-auto max-h-72 rounded-lg" />

---
title: "Apprentissage Non Supervisé"
level: 2
class: section-slide
---

<div class="section-kicker">3. Régression</div>

# Apprentissage Non Supervisé

---
title: "Type d'Apprentissage"
level: 3
---

# Type d'Apprentissage

<div class="block-defn">
<div class="block-title">Apprentissage supervisé</div>

La régression est une technique d'apprentissage supervisé, ce qui signifie que le modèle est entraîné sur un ensemble de données étiquetées où chaque observation a une valeur cible associée.

</div>

<div class="block-defn">
<div class="block-title">Apprentissage non supervisé</div>

Il existe des techniques qui ne sont pas basées sur la régression mais qui peuvent être utilisées pour des tâches de classification ou de clustering, telles que les k-means, l'analyse en composantes principales (PCA), etc.

</div>

---
title: "Clustering"
level: 3
---

# Clustering

<div class="block-defn">
<div class="block-title">Définition</div>

Le clustering est une famille de techniques d'apprentissage <span class="text-red"><strong>non supervisé</strong></span> qui consiste à regrouper des observations similaires en clusters ou groupes basés sur leurs caractéristiques.

</div>

<div class="block-defn">
<div class="block-title">Algorithmes de clustering</div>

Parmi les algorithmes de clustering les plus courants, on trouve :

- K-means
- Clustering hiérarchique
- DBSCAN (Density-Based Spatial Clustering of Applications with Noise)

</div>

---
title: "Réduction de dimensionalité"
level: 3
---

# Réduction de dimensionalité

<div class="block-defn">
<div class="block-title">Définition</div>

La réduction de dimensionnalité est une technique d'apprentissage <span class="text-red"><strong>non supervisé</strong></span> qui vise à réduire le nombre de variables (dimensions) dans un ensemble de données tout en préservant autant que possible l'information pertinente.

</div>

<div class="block-defn">
<div class="block-title">Techniques courantes</div>

Parmi les techniques courantes de réduction de dimensionnalité, on trouve :

- Analyse en composantes principales (PCA)
- t-SNE (t-distributed Stochastic Neighbor Embedding)
- Autoencodeurs

</div>
