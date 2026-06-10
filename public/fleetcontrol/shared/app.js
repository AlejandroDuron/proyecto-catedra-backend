
const pages = {
  dashboard: {
    file: 'index.html',
    titleLight: 'Dashboard',
    titleBold: 'operativo',
    section: 'Overview',
    icon: 'home',
  },
  vehicles: {
    file: 'vehicles.html',
    titleLight: 'Gestión de',
    titleBold: 'Vehículos',
    section: 'Vehículos',
    icon: 'directions_car',
  },
  fleets: {
    file: 'fleets.html',
    titleLight: 'Gestión de',
    titleBold: 'Flotas',
    section: 'Flotas',
    icon: 'groups',
  },
  drivers: {
    file: 'drivers.html',
    titleLight: 'Gestión de',
    titleBold: 'Pilotos',
    section: 'Pilotos',
    icon: 'person',
  },
  routes: {
    file: 'routes.html',
    titleLight: 'Planificacion de',
    titleBold: 'Rutas',
    section: 'Rutas',
    icon: 'route',
  },
  fuel: {
    file: 'fuel.html',
    titleLight: 'Control de',
    titleBold: 'Combustible',
    section: 'Combustible',
    icon: 'local_gas_station',
  },
  maintenance: {
    file: 'maintenance.html',
    titleLight: 'Control de',
    titleBold: 'Mantenimiento',
    section: 'Mantenimiento',
    icon: 'build',
  },
};

const vehicles = [
  {
    plate: 'P123456',
    brand: 'Toyota',
    model: 'Hilux',
    year: 2022,
    type: 'Pickup',
    status: 'Disponible',
    fuel: 80,
    capacity: '1,200 kg',
    mileage: '35,000 km',
  },
  {
    plate: 'C889102',
    brand: 'Freightliner',
    model: 'M2',
    year: 2020,
    type: 'Camión',
    status: 'En Ruta',
    fuel: 35,
    capacity: '8,500 kg',
    mileage: '142,000 km',
  },
  {
    plate: 'V445123',
    brand: 'Ford',
    model: 'Transit',
    year: 2023,
    type: 'Van',
    status: 'Mantenimiento',
    fuel: 100,
    capacity: '2,000 kg',
    mileage: '18,900 km',
  },
  {
    plate: 'P882931',
    brand: 'Nissan',
    model: 'Frontier',
    year: 2021,
    type: 'Pickup',
    status: 'Pendiente',
    fuel: 60,
    capacity: '1,100 kg',
    mileage: '58,400 km',
  },
];

const maintenanceRows = [
  ['TRK-501', 'Cambio de Aceite y Filtros - Preventivo 10k', 'Oct 24, 2023', '$ 450.00'],
  ['VAN-234', 'Revisión de Sistema de Frenos', 'Oct 22, 2023', '$ 1,200.00'],
  ['LGT-567', 'Reemplazo de Neumáticos Delanteros', 'Oct 20, 2023', '$ 890.00'],
  ['MTC-112', 'Alineación y Balanceo', 'Oct 18, 2023', '$ 120.00'],
];

const statusClasses = {
  Disponible: 'bg-[#E8F8F5] text-[#117A65]',
  'En Ruta': 'bg-[#EBF5FB] text-[#2874A6]',
  Mantenimiento: 'bg-[#FDEDEC] text-[#CB4335]',
  Pendiente: 'bg-[#FEF9E7] text-[#B9770E]',
};

function logo() {
  return `
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#1A1A1A"/>
      <path d="M16 2V16H30C30 8.26801 23.732 2 16 2Z" fill="#E8E8E8"/>
      <path d="M16 30V16H2C2 23.732 8.26801 30 16 30Z" fill="#E8E8E8"/>
      <line x1="16" y1="2" x2="16" y2="30" stroke="#1A1A1A" stroke-width="1.5"/>
      <line x1="2" y1="16" x2="30" y2="16" stroke="#1A1A1A" stroke-width="1.5"/>
    </svg>
  `;
}

function topBar() {
  return `
    <div class="flex items-center gap-4 bg-[#FFFFFF] px-4 py-2 rounded-full shadow-sm shrink-0">
      <button class="focus-ring text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors flex items-center" aria-label="Buscar">
        <span class="material-symbols-outlined text-[20px]">search</span>
      </button>
      <div class="w-px h-4 bg-[#E4E4E4]"></div>
      <button class="focus-ring flex items-center gap-2 cursor-pointer text-sm font-medium" aria-label="Selector de fecha">
        Today
        <span class="material-symbols-outlined text-[16px]">expand_more</span>
      </button>
      <div class="w-px h-4 bg-[#E4E4E4]"></div>
      <div class="w-8 h-8 rounded-full bg-[#EEEEEE] overflow-hidden flex items-center justify-center text-xs font-bold text-[#6B6B6B]">
        FC
      </div>
    </div>
  `;
}

function navLink(pageKey, icon, label, currentPage, badge = '') {
  const page = pages[pageKey];
  const active = currentPage === pageKey ? ' is-active' : '';
  return `
    <a class="nav-item${active}" href="${page.file}" aria-current="${active ? 'page' : 'false'}">
      <span class="material-symbols-outlined text-[20px]">${icon}</span>
      <span>${label}</span>
      ${badge ? `<span class="ml-auto px-2 py-0.5 rounded-full bg-[#F5893A] text-[#FFFFFF] text-[11px] font-bold">${badge}</span>` : ''}
    </a>
  `;
}

function sidebar(currentPage) {
  const dashboardOpen = currentPage === 'dashboard' ? 'true' : 'false';
  return `
    <aside class="sidebar fixed top-0 left-0 z-40 w-sidebar h-screen border-r border-[#E4E4E4] flex flex-col py-8 max-[900px]:relative max-[900px]:w-full max-[900px]:h-auto max-[900px]:py-5">
      <div class="px-8 mb-10 flex items-center gap-4 max-[900px]:mb-5">
        ${logo()}
        <span class="text-xl font-medium tracking-tight text-[#1A1A1A]">FleetControl</span>
      </div>

      <nav class="flex-1 overflow-y-auto px-4 space-y-2">
        <div class="nav-group" data-open="${dashboardOpen}">
          <button class="nav-item w-full" type="button" data-toggle-group>
            <span class="material-symbols-outlined text-[20px]">dataset</span>
            <span>Dashboard</span>
            <span class="material-symbols-outlined nav-chevron text-[16px]">expand_more</span>
          </button>
          <div class="nav-children ml-4 mt-1 pl-3 border-l border-[#CECECE]/60 space-y-1">
            <a class="nav-subitem ${currentPage === 'dashboard' ? 'is-active' : ''}" href="index.html">Overview</a>
            <a class="nav-subitem" href="index.html#alerts">
              <span>Alerts</span>
              <span class="px-2 py-0.5 rounded-full bg-[#FEF0F0] text-[#F07070] text-[11px] font-bold">3</span>
            </a>
            <a class="nav-subitem" href="index.html#reports">Reports</a>
          </div>
        </div>

        ${navLink('vehicles', 'directions_car', 'Vehicles', currentPage)}
        ${navLink('fleets', 'groups', 'Fleets', currentPage)}

        <div class="nav-group" data-open="${currentPage === 'drivers' ? 'true' : 'false'}">
          <button class="nav-item w-full ${currentPage === 'drivers' ? 'is-active' : ''}" type="button" data-toggle-group>
            <span class="material-symbols-outlined text-[20px]">person</span>
            <span>Drivers</span>
            <span class="material-symbols-outlined nav-chevron text-[16px]">expand_more</span>
          </button>
          <div class="nav-children ml-4 mt-1 pl-3 border-l border-[#CECECE]/60 space-y-1">
            <a class="nav-subitem" href="drivers.html">Disponibilidad</a>
            <a class="nav-subitem" href="drivers.html#licenses">Licencias</a>
          </div>
        </div>

        <div class="nav-group" data-open="${currentPage === 'routes' ? 'true' : 'false'}">
          <button class="nav-item w-full ${currentPage === 'routes' ? 'is-active' : ''}" type="button" data-toggle-group>
            <span class="material-symbols-outlined text-[20px]">route</span>
            <span>Routes</span>
            <span class="material-symbols-outlined nav-chevron text-[16px]">expand_more</span>
          </button>
          <div class="nav-children ml-4 mt-1 pl-3 border-l border-[#CECECE]/60 space-y-1">
            <a class="nav-subitem" href="routes.html">Asignaciones</a>
            <a class="nav-subitem" href="routes.html#history">Historial</a>
          </div>
        </div>

        ${navLink('fuel', 'local_gas_station', 'Fuel', currentPage, currentPage === 'fuel' ? '' : '3')}
        ${navLink('maintenance', 'build', 'Maintenance', currentPage)}
      </nav>

      <div class="mt-auto px-4 pt-8 space-y-2">
        <a class="nav-item" href="#">
          <span class="material-symbols-outlined text-[20px]">settings</span>
          <span>Settings</span>
        </a>
        <a class="nav-item" href="#">
          <span class="material-symbols-outlined text-[20px]">logout</span>
          <span>Logout</span>
        </a>
      </div>
    </aside>
  `;
}

function pageHeader(page) {
  return `
    <header class="flex items-center justify-between gap-4 mb-8 max-[720px]:items-start max-[720px]:flex-col">
      <h1 class="page-title text-[clamp(2.25rem,4vw,3.5rem)] leading-none text-[#1A1A1A]">
        <span class="font-normal">${page.titleLight}</span>
        <span class="font-bold">${page.titleBold}</span>
      </h1>
      ${topBar()}
    </header>
  `;
}

function deltaBadge(direction, value) {
  const positive = direction === 'up';
  return `
    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold ${positive ? 'bg-[#EAF7F0] text-[#2E8A5A]' : 'bg-[#FEF0F0] text-[#F07070]'}">
      <span class="material-symbols-outlined text-[12px]">${positive ? 'arrow_upward' : 'arrow_downward'}</span>
      ${value}
    </span>
    <span class="text-xs text-[#6B6B6B]">vs last week</span>
  `;
}

function sparkline(color, size = 'large', path = 'M0,50 L10,40 L30,45 L50,20 L70,30 L90,10 L100,25') {
  const dimensions = size === 'large' ? 'absolute bottom-6 right-6 w-32 h-16' : 'w-16 h-8';
  return `
    <svg class="sparkline ${dimensions}" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
      <path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `;
}

function largeKpi(icon, label, value, color, deltaDirection, delta, path) {
  return `
    <article class="kpi-card group bg-[#F8F9FA] rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
      <div class="flex items-center justify-between z-10">
        <div class="w-10 h-10 rounded-full bg-[#FFFFFF] flex items-center justify-center shadow-sm">
          <span class="material-symbols-outlined text-[20px] text-[#1A1A1A]">${icon}</span>
        </div>
        <button class="focus-ring opacity-0 group-hover:opacity-100 transition-opacity text-[#B0B0B0]" aria-label="Mas opciones">
          <span class="material-symbols-outlined text-[20px]">more_horiz</span>
        </button>
      </div>
      <div class="mt-12 z-10">
        <div class="flex items-center gap-2 mb-1">
          <h2 class="text-lg font-medium text-[#1A1A1A]">${label}</h2>
          <span class="material-symbols-outlined text-[14px] text-[#B0B0B0]">help</span>
        </div>
        <div class="text-[56px] leading-none font-bold text-[#1A1A1A] mb-4">${value}</div>
        <div class="flex items-center gap-2">${deltaBadge(deltaDirection, delta)}</div>
      </div>
      ${sparkline(color, 'large', path)}
    </article>
  `;
}

function smallKpi(label, value, color, path) {
  return `
    <article class="kpi-card-small bg-[#F8F9FA] rounded-2xl p-5 flex items-center justify-between relative overflow-hidden">
      <div>
        <p class="text-sm font-medium text-[#1A1A1A]">${label}</p>
        <p class="text-[30px] leading-none font-bold text-[#1A1A1A] mt-2">${value}</p>
      </div>
      ${sparkline(color, 'small', path)}
    </article>
  `;
}

function dashboardContent() {
  return `
    <main class="main-panel p-8 flex-1 flex flex-col gap-8">
      <section class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        ${largeKpi('directions_car', 'Disponibles', '42', '#5DBF8A', 'up', '5.2%', 'M0,48 L12,36 L28,42 L44,32 L58,38 L72,18 L86,25 L100,10')}
        ${largeKpi('route', 'En Ruta', '18', '#60A5FA', 'up', '12.4%', 'M0,44 L12,44 L28,41 L42,45 L55,25 L68,30 L82,12 L100,20')}
        <div class="grid grid-rows-2 gap-4">
          ${smallKpi('En Mantenimiento', '5', '#FBBF24', 'M0,26 L16,31 L32,18 L48,28 L66,12 L84,30 L100,9')}
          ${smallKpi('Abast. Pendiente', '3', '#F07070', 'M0,18 L18,18 L30,30 L45,16 L62,17 L78,15 L100,28')}
        </div>
      </section>

      <section class="flex-1">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-xl font-medium text-[#1A1A1A]">Últimos Mantenimientos</h2>
          <a class="inline-flex items-center gap-1 bg-[#EEEEEE] hover:bg-[#E4E4E4] rounded-md px-3 py-1.5 text-xs font-medium transition-colors" href="maintenance.html">
            Ver todos
            <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
          </a>
        </div>
        <div class="table-wrap overflow-x-auto">
          <table class="w-full min-w-[720px] border-collapse">
            <thead>
              <tr class="border-b border-[#CCCCCC]/30">
                <th class="py-3 text-left text-sm font-normal text-[#6B6B6B]">Vehicle Plate</th>
                <th class="py-3 text-left text-sm font-normal text-[#6B6B6B]">Description</th>
                <th class="py-3 text-left text-sm font-normal text-[#6B6B6B]">Date</th>
                <th class="py-3 text-right text-sm font-normal text-[#6B6B6B]">Cost</th>
              </tr>
            </thead>
            <tbody>
              ${maintenanceRows.map(row => `
                <tr class="border-b border-[#CCCCCC]/20 hover:bg-[#F9F9F9]/50 transition-colors">
                  <td class="py-4 pr-4 font-mono text-sm text-[#1A1A1A]">${row[0]}</td>
                  <td class="py-4 pr-4 text-sm text-[#6B6B6B]">${row[1]}</td>
                  <td class="py-4 pr-4 text-sm text-[#6B6B6B]">${row[2]}</td>
                  <td class="py-4 text-right font-mono text-sm text-[#6B6B6B]">${row[3]}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  `;
}

function vehicleStatus(status) {
  return `
    <span class="inline-flex items-center px-2.5 py-1 rounded-full ${statusClasses[status]} text-xs font-bold uppercase tracking-wider whitespace-nowrap">
      ${status}
    </span>
  `;
}

function fuelBar(value) {
  return `
    <div class="flex items-center gap-3">
      <div class="w-20 h-1.5 bg-[#DADADA] rounded-full overflow-hidden">
        <div class="bg-[#1A1A1A] h-full rounded-full" style="width: ${value}%"></div>
      </div>
      <span class="text-xs text-[#6B6B6B] w-8">${value}%</span>
    </div>
  `;
}

function vehiclesContent() {
  return `
    <main class="main-panel p-8 flex-1">
      <section class="bg-[#FFFFFF] rounded-xl p-6 border border-[#E8E8E8] shadow-[0_1px_3px_rgba(0,0,0,0.06)] min-h-full flex flex-col">
        <div class="table-wrap overflow-x-auto flex-1">
          <table class="w-full min-w-[1040px] text-left border-collapse">
            <thead>
              <tr class="border-b border-[#E8E8E8]">
                ${['PLACA', 'MARCA/MODELO', 'AÑO', 'TIPO', 'ESTADO', 'COMBUSTIBLE', 'CAPACIDAD', 'KILOMETRAJE', 'ACCIONES'].map((header, index) => `
                  <th class="py-4 px-4 text-xs font-medium uppercase tracking-[0.05em] text-[#6B6B6B] whitespace-nowrap ${index > 5 ? 'text-right' : ''} ${index === 8 ? 'text-center' : ''}">${header}</th>
                `).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E8E8E8]">
              ${vehicles.map(vehicle => `
                <tr class="vehicle-row group hover:bg-[#F4F3F3] transition-colors">
                  <td class="py-4 px-4 font-mono text-lg font-medium text-[#1A1A1A]">${vehicle.plate}</td>
                  <td class="py-4 px-4 font-medium text-[#1A1A1A]">${vehicle.brand} ${vehicle.model}</td>
                  <td class="py-4 px-4 text-[#6B6B6B]">${vehicle.year}</td>
                  <td class="py-4 px-4 text-[#6B6B6B]">${vehicle.type}</td>
                  <td class="py-4 px-4">${vehicleStatus(vehicle.status)}</td>
                  <td class="py-4 px-4">${fuelBar(vehicle.fuel)}</td>
                  <td class="py-4 px-4 text-right text-[#6B6B6B]">${vehicle.capacity}</td>
                  <td class="py-4 px-4 text-right text-[#6B6B6B]">${vehicle.mileage}</td>
                  <td class="py-4 px-4 text-center">
                    <button class="row-actions focus-ring inline-flex w-8 h-8 rounded-full hover:bg-[#E8E8E8] items-center justify-center text-[#6B6B6B] transition-all" aria-label="Acciones para ${vehicle.plate}">
                      <span class="material-symbols-outlined text-[20px]">more_horiz</span>
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <footer class="pt-4 mt-4 border-t border-[#E8E8E8] flex items-center justify-between gap-4">
          <p class="text-sm text-[#6B6B6B]">Mostrando 4 de 128 vehículos</p>
          <div class="flex items-center gap-2">
            <button class="focus-ring w-8 h-8 rounded-full border border-[#E8E8E8] shadow-sm inline-flex items-center justify-center text-[#6B6B6B] opacity-50" disabled aria-label="Pagina anterior">
              <span class="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button class="focus-ring w-8 h-8 rounded-full border border-[#E8E8E8] shadow-sm inline-flex items-center justify-center text-[#1A1A1A] hover:bg-[#F4F3F3]" aria-label="Pagina siguiente">
              <span class="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
        </footer>
      </section>
    </main>
  `;
}

function stubContent(pageKey) {
  const page = pages[pageKey];
  const copy = {
    fleets: 'Vista preparada para listar flotas, tipo, descripción y vehículos asignados desde /api/v1/fleets.',
    drivers: 'Vista preparada para disponibilidad de pilotos, licencia, vencimiento y vehículo asignado desde /api/v1/drivers.',
    routes: 'Vista preparada para rutas con origen, destino, distancia y tiempo estimado desde /api/v1/routes.',
    fuel: 'Vista preparada para abastecimientos, galones, costo total, fecha y estado desde /api/v1/fuel-supplies.',
    maintenance: 'Vista preparada para mantenimientos, costo, fecha y próximo kilometraje desde /api/v1/maintenances.',
  };

  return `
    <main class="main-panel p-8 flex-1 flex">
      <section class="w-full min-h-full flex flex-col">
        <h2 class="text-xl font-semibold text-[#1A1A1A]">${page.section}</h2>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-[#6B6B6B]">${copy[pageKey]}</p>
        <div class="flex-1 min-h-[460px] flex items-center justify-center">
          <div class="text-center">
            <div class="mx-auto w-16 h-16 rounded-full bg-[#F4F3F3] flex items-center justify-center">
              <span class="material-symbols-outlined text-[32px] text-[#B0B0B0]">${page.icon}</span>
            </div>
            <p class="mt-4 text-sm font-medium text-[#B0B0B0]">No data yet</p>
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderContent(pageKey) {
  if (pageKey === 'dashboard') return dashboardContent();
  if (pageKey === 'vehicles') return vehiclesContent();
  return stubContent(pageKey);
}

function boot() {
  const root = document.querySelector('#app');
  const pageKey = root?.dataset.page || 'dashboard';
  const page = pages[pageKey] || pages.dashboard;
  document.title = `FleetControl - ${page.section}`;

  root.innerHTML = `
    <div class="app-shell flex max-[900px]:block">
      ${sidebar(pageKey)}
      <div class="desktop-spacer ml-sidebar flex-1 min-h-screen p-8 max-[900px]:ml-0 max-[900px]:p-4">
        ${pageHeader(page)}
        ${renderContent(pageKey)}
      </div>
    </div>
  `;

  document.querySelectorAll('[data-toggle-group]').forEach((button) => {
    button.addEventListener('click', () => {
      const group = button.closest('.nav-group');
      group.dataset.open = group.dataset.open === 'true' ? 'false' : 'true';
    });
  });
}

if (document.querySelector('#app')) {
  boot();
} else {
  document.addEventListener('DOMContentLoaded', boot);
}
