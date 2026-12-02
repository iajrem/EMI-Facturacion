<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Mis Turnos — Liquidación de Turnos y Nómina (Colombia 2026)

Aplicación web para registrar turnos médicos (consulta, AVA/virtual, pacientes, recargos nocturnos, dominicales/festivos y horas extra por trisemana) y calcular en tiempo real el ingreso bruto, las deducciones de ley y el neto a recibir en caja.

## Descuentos y Retención en la Fuente (Procedimiento 1 DIAN)

Cuando miras lo que llevas ganado en el mes, **Mis Turnos** muestra el neto real que llega a tu cuenta con los descuentos de ley aplicados y discriminados línea por línea en el detalle de descuentos del Resumen y del Extracto Final:

- **Salud (4 %)** sobre el IBC.
- **Pensión (4 %)** sobre el IBC.
- **Fondo de Solidaridad Pensional (1 %)** si tu ingreso/IBC del mes supera 4 SMMLV (`SMMLV 2026 = $1.750.905`).
- **Retención en la fuente** en su propio renglón.
- **Descuentos fijos de tu empresa** (deducciones adicionales activas).

### ¿Cómo calcula la Retención en la Fuente?

Aplica el **Procedimiento 1 de la DIAN (Art. 383 E.T.)**:

1. Toma el total ganado en el mes (**bruto**).
2. Resta los aportes obligatorios de **salud, pensión y fondo de solidaridad**.
3. Resta las deducciones tributarias configuradas (si aplican) y el **25 % como renta exenta**.
4. Convierte la base gravable resultante a **UVT 2026 (`$52.374`)**.
5. Aplica la tabla oficial del Art. 383 E.T.: si la base es menor o igual a **95 UVT**, la retención es **$0**; si supera ese tope, aplica la tarifa marginal sobre el exceso (`19 %`, `28 %`, `33 %`, etc.).
6. **Redondea a miles**, igual que el desprendible de nómina.

#### Ejemplo de referencia (`$8.000.000` brutos)

- Aportes (Salud 4 % + Pensión 4 % + Solidaridad 1 %): `$720.000` → Neto gravable preliminar: `$7.280.000`.
- Renta exenta (25 %): `$1.820.000` → Base gravable: `$5.460.000` (`≈ 104,25 UVT` a `$52.374`).
- Exceso sobre 95 UVT (`9,25 UVT`) al `19 %` = `$92.051` → redondeado a miles: **`$92.000`**.

En la práctica, sin deducciones adicionales, la retención empieza a aplicarse cuando el bruto mensual supera aproximadamente los **`$7,3 millones`**.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Configure environment variables if needed in `.env.local`
3. Run the app:
   `npm run dev`
