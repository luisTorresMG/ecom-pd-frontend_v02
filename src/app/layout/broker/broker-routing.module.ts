import { AuthGuard } from './guards/auth.guard';
import { AuthGuardL } from './guards/lote.guard';
import { AuthGuardC } from './guards/comlot.guard';
// import { GestorCreditosComponent } from './components/gestion-creditos/gestion-creditos.component';
// import { BrokerEmissionComponent } from './components/emission/broker-emission.component';
import { Component, NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BrokerComponent } from './broker.component';
import { LoginComponent } from './components/login';
import { LoginRemoteComponent } from './components/login/login-remote.component';
import { LoginEpsComponent } from './components/login-eps/login-eps.component';
import { WelcomeComponent } from '@shared/components/soat/generic/welcome/welcome.component';


// import { MaintenanceSuspensionPeriodsComponent } from './components/maintenance-suspension-periods/maintenance-suspension-periods.component';
const broutes: Routes = [
    { path: 'login-remote', component: LoginRemoteComponent },
    { path: 'login-eps/:partner', component: LoginEpsComponent },
    {
        path: '',
        component: BrokerComponent,
        children: [
            { path: 'welcome', component: WelcomeComponent },
            { path: 'login', component: LoginComponent },
            { path: 'salepanel', component: SalePanelComponent },
            { path: 'step01', component: Step01Component },
            { path: 'step02', component: Step02Component },
            { path: 'step03', component: Step03Component },
            { path: 'step04', component: Step04Component },
            {
                path: 'step05',
                component: Step05Component,
                canActivate: [SoatSummaryGuard],
            },
            { path: 'stepAll', component: BrokerEmissionComponent },
            { path: 'resultado/:key', component: ResultadoComponent },
            { path: 'rescupon', component: ResPagoEfectivoComponent },
            { path: 'resvaucher', component: ResVaucherComponent },
            { path: 'historial', component: HistorialComponent },
            { path: 'payroll', component: PayrollComponent },
            {
                path: 'payrolladd/:accion/:id/:nidstate',
                component: PayrollAddComponent,
            },
            { path: 'payrollvisa/:key', component: PayrollResultadoVisaComponent },
            { path: 'prepayroll', component: PrePayrollListComponent },
            {
                path: 'prepayrolladd/:accion/:id/:nidstate',
                component: PrePayrollAddComponent,
            },
            {
                path: 'prepayrollvisa/:key',
                component: PrePayrollResultadoVisaComponent,
            },
            { path: 'campaign', component: CampaignListComponent },
            {
                path: 'campaignadd/:accion/:id/:nidstate',
                component: CampaignAddComponent,
            },
            { path: 'commissionlot', component: CommissLotComponent },
            {
                path: 'commission',
                component: CommissionComponent,
                canActivate: [RestrictGuard],
            },
            {
                path: 'commission-auth',
                component: CommissionAuthComponent,
                canActivate: [RestrictGuard],
            },
            {
                path: 'commissionlot-add/:accion/:id/:nidstate/:nibranch',
                component: CommissionLotAddComponent,
                canActivate: [AuthGuardL],
            },
            {
                path: 'reporte-cobranzas',
                component: ReporteLoteCobranzasComponent,
                canActivate: [ValidateLotGuard],
            },
            { path: 'rptventascf', component: ReportsalescfComponent },
            { path: 'rptventascv', component: ReportsalescvComponent },
            { path: 'rptventaspro', component: ReportsalesproComponent },
            { path: 'rptcomisspro', component: ReportcomissproComponent },
            { path: 'rptcomisscv', component: ReportcomisscvComponent },
            { path: 'rptventascertif', component: ReportsalescertificateComponent },
            { path: 'retrieve', component: RetrievePasswordComponent },
            { path: 'retrieve-send', component: RetrieveSendComponent },
            { path: 'renew-password', component: RenewPasswordComponent },
            { path: 'rebill', component: RebillComponent },
            {
                path: 'validacion-lotes',
                component: ValidationLotComponent,
                canActivate: [ValidateLotGuard],
            },
            // KUNTUR 20190812
            { path: 'quotation', component: QuotationComponent },
            // {
            //     path: 'sctr',
            //     loadChildren: () =>
            //         import('./components/quote/pd-sctr/pd-sctr.module').then(
            //             (m) => m.PdSctrModule
            //         ),
            // },
            // {
            //     path: 'accidentes-personales',
            //     loadChildren: () =>
            //         import(
            //             './components/quote/acc-personales/acc-personales.module'
            //         ).then((m) => m.AccPersonalesModule),
            // },
            // {
            //     path: 'desgravamen-devolucion',
            //     loadChildren: () =>
            //         import(
            //             './components/quote/desgravamen-devolucion/desgravamen-devolucion.module'
            //         ).then((m) => m.DesgravamenDevolucionModule),
            // },
            // {
            //     path: 'vida-grupo',
            //     loadChildren: () =>
            //         import(
            //             './components/quote/acc-personales/acc-personales.module'
            //         ).then((m) => m.AccPersonalesModule),
            // },
            // {
            //     path: 'desgravamen',
            //     loadChildren: () =>
            //         import('../desgravamen/desgravamen.module').then(
            //             (m) => m.DesgravamenModule
            //         ),
            // },
            // {
            //     path: 'vida-inversion',
            //     loadChildren: () =>
            //         import('../vida-inversion/vida-inversion.module').then(
            //             (m) => m.VidaInversionModule
            //         ),
            // },
            { path: 'request-status', component: RequestStatusComponent },
            { path: 'transaction-report', component: TransactionReportComponent },
            { path: 'insured-report', component: InsuredReportComponent },
            { path: 'state-report', component: StateReportComponent },
            { path: 'panel', component: PanelComponent },
            { path: 'panel-vidaley/:key', component: PanelComponent },
            { path: 'panel-sctr/:key', component: PanelComponent },
            {
                path: 'certificado-electronico',
                component: CertificadoElectronicoComponent,
            },
            { path: 'home', component: HomeComponent },
            {
                path: 'contractor-location',
                component: ContractorLocationIndexComponent,
            },
            { path: 'policy/emit', component: PolicyFormComponent }, // modo: emitir
            {
                path: 'policy/transaction/:mode',
                component: PolicyTransactionsComponent,
            }, // modo: emitir, incluir, renovar
            { path: 'policy-transactions', component: PolicyIndexComponent },
            {
                path: 'policy-movement-proof',
                component: PolicyMovementProofComponent,
            },
            { path: 'add-contracting', component: AddContractingComponent },
            { path: 'agency', component: AgencyIndexComponent },
            { path: 'agency-form', component: AgencyFormComponent },
            { path: 'quotation-evaluation', component: QuotationEvaluationComponent },
            { path: 'products', component: ProductComponent },
            { path: 'contractor-state', component: ContractorStateComponent },
            { path: 'process-viewer', component: ProcessViewerComponent },
            { path: 'policy-evaluation', component: PolicyEvaluationComponent },
            { path: 'policy-request', component: PolicyRequestComponent },
            { path: 'policy/resultado/:key', component: PolicyResultComponent },
            { path: 'policy/pago-efectivo', component: PolicyCipComponent },
            { path: 'policy/pago-kushki', component: PolicyLinkComponent },
            { path: 'process-error', component: MonitoringErrorComponent },
            { path: 'monitoring', component: MonitoringComponent },
            { path: 'sales-report-client', component: SaleClientReportComponent },
            { path: 'sales-report-channel', component: SaleChannelReportComponent },
            {
                path: 'sales-report-enterprise',
                component: SaleEnterpriseReportComponent,
            },
            {
                path: 'commission-report-enterprise',
                component: CommissionEnterpriseReportComponent,
            },
            {
                path: 'commission-report-channel',
                component: CommissionChannelReportComponent,
            },
            { path: 'payrollkuntur', component: PayrollKunturComponent },
            { path: 'bill-report-receipt', component: BillReportReceiptComponent },
            {
                path: 'payrollkunturadd/:accion/:id/:nidstate',
                component: PayrollAddComponent,
            },
            { path: 'cover', component: CoverIndexComponent },
            { path: 'module', component: ModuleIndexComponent },
            { path: 'add-cover', component: AddCoverComponent },
            { path: 'add-module', component: AddModuleComponent },
            {
                path: 'policy-transactions-all',
                component: PolicyTransactionsAllComponent,
            },
            { path: 'plot', component: PlotComponent },
            {
                path: 'cover-specific-information',
                component: CoverSpecificInformationComponent,
            },
            { path: 'cover-rate', component: CoverRateComponent },
            { path: 'cover-rate-detail', component: CoverRateDetailComponent },
            {
                path: 'policy-movement-cancel',
                component: PolicyMovementCancelComponent,
            },
            { path: 'process-demand-index', component: ProcessDemandIndexComponent },
            { path: 'Commission', component: CommissionKunturComponent },
            { path: 'Commission-edit', component: CommissionModalComponent },
            { path: 'bandeja', component: BandejaComponent },
            { path: 'premiumReport', component: PremiumReportComponent }, // Reporte de Primas
            {
                path: 'premiumReportTracking',
                component: PremiumReportTrackingComponent,
            }, // Monitoreo de Report
            {
                path: 'request-proforma-policy',
                component: RequestProformaPolicyComponent,
            }, // Consulta de proformas
            { path: 'interface-crossing', component: InterfaceCrossingComponent }, // Cruce de Interfaces
            { path: 'currently-insured', component: CurrentlyInsuredComponent }, // Consulta de asegurados vigentes
            { path: 'credit-politica', component: CreditPoliticaComponent },
            {
                path: 'status-payment-client',
                component: PaymentClientStatusComponent,
            },
            { path: 'quotation-covid', component: QuotationCovidComponent },
            { path: 'request-covid', component: RequestCovidComponent },
            { path: 'covid-evaluation', component: CovidEvaluationComponent },
            { path: 'policy-covid', component: PolicyCovidComponent },
            { path: 'login-profile', component: LoginProfileComponent },
            { path: 'minimum-premium', component: MinimumPremiumComponent },
            { path: 'parameter-settings', component: ParameterSettingsComponent },
            { path: 'settings-rmv', component: SettingsRmvComponent },
            { path: 'logs-usuarios', component: LogsUsuariosComponent },
            { path: 'plataforma-panel', component: PlataformaPanelComponent },
            { path: 'comprobantes', component: ComprobantesComponent },
            { path: 'nota-credito-colegios', component: NotaCreditoSaldoComponent },
            { path: 'bandeja-aprobacion', component: AuthorizationComponent },
            { path: 'quotation-report', component: QuotationReportComponent },
            { path: 'preliminary-report', component: PreliminaryReportComponent },
            {
                path: 'request-preliminary-monitoreo',
                component: RequestPreliminaryMonitoreoComponent,
            },
            { path: 'asesoria-broker', component: AsesoriaBrokerComponent },
            {
                path: 'request-asesoria-broker',
                component: RequestAsesoriaBrokerComponent,
            },
            { path: 'reporte-ctas-xcobrar', component: ReporteCtasXcobrarComponent },
            {
                path: 'request-reporte-ctas-xcobrar',
                component: RequestReporteCtasXCobrarComponent,
            },
            {
                path: 'reporte-preliminary-report-pay',
                component: PreliminaryReportPayComponent,
            },
            {
                path: 'request-preliminary-monitoreo-pay',
                component: RequestPreliminaryMonitoreoPayComponent,
            },
            {
                path: 'request-reporte-cierre',
                component: RequestReporteCierreComponent,
            },
            { path: 'reporte-cierre', component: ReporteCierreComponent },
            { path: 'notas-credito', component: NotasCreditoComponent },
            {
                path: 'request-notas-credito',
                component: RequestNotasCreditoComponent,
            },
            { path: 'creditNote', component: CreditNoteComponent },
            { path: 'reporte-soat', component: ReporteSoatComponent },
            { path: 'request-reporte-soat', component: RequestReporteSoatComponent },
            {
                path: 'request-asesoria-broker',
                component: RequestAsesoriaBrokerComponent,
            },
            { path: 'tray-transact/:typeSearch', component: TrayTransactComponent },
            { path: 'transact-access/:token', component: TransactAccessComponent },
            {
                path: 'transact-access-desgravamen/:token',
                component: TransactAccessDesgravamenComponent,
            }, // R.P.
            { path: 'transact-evaluation', component: TransactEvaluationComponent },
            {
                path: 'transact-evaluation-desgravamen',
                component: TransactEvaluationDesgravamenComponent,
            }, // R.P.
            { path: 'report-indicators', component: ReportIndicatorsComponent },
            {
                path: 'generacion-qr',
                component: GeneracionQrComponent,
                canActivate: [RestrictGuard],
            },
            {
                path: 'generacion-qr-add',
                component: GeneracionQrAddComponent,
                canActivate: [RestrictGuard],
            },
            { path: 'reporte-vdp', component: AtpReportComponent }, // Reporte de VDP+
            { path: 'reporte-tecnic', component: VdpTecnicReportComponent }, // Reporte tecnico de VDP+
            { path: 'control-vdp-report', component: VdpControlReportComponent }, // Reporte control VDP
            { path: 'config-commission', component: ConfigCommissionComponent }, // Configuracion de Comisiones VDP+
            {
                path: 'control-detail-vdp-report',
                component: VdpControlDetailReportComponent,
            }, // Reporte detalle control VDP
            {
                path: 'anual-resume-vdp-report',
                component: VdpAnualResumeReportComponent,
            }, // Reporte resume anual VDP
            {
                path: 'month-resume-vdp-report',
                component: VdpMonthResumeReportComponent,
            }, // Reporte resume mes VDP
            {
                path: 'daily-resume-vdp-report',
                component: VdpDailyResumeReportComponent,
            }, // Reporte resume dia VDP
            {
                path: 'Reserve-Registry-Report',
                component: VdpReserveRegistryReportComponent,
            }, // Reporte de Reserva y Reaseguros VDP+
            {
                path: 'reporte-comision-vdp',
                component: VdpComisionReportComponent,
            }, // Reporte de Provisión de Comisiones VDP+
            {
                path: 'reporte-renovacion-vdp',
                component: VdpRenovationReportComponent,
            }, // Reporte de Renovación VDP+
            {
                path: 'reporte-contacomision-vdp',
                component: VdpContaComisionReportComponent,
            }, // Reporte de Contabilidad Comision VDP+
            {
                path: 'reporte-facturation-vdp',
                component: VdpFacturationReportComponent,
            }, // Reporte de Facturación VDP+
            {
                path: 'reporte-convenio-vdp',
                component: VdpConveniosReportComponent,
            },
            /* REPORTE DE COMISIONES VDP */
            { path: 'reporte-Comision-Generate-vdp', component: VdpProvisionComisionReportGenerateComponent },
            { path: 'reporte-Comision-Consultation-vdp', component: VdpProvisionComisionConsultationComponent },
            { path: 'reporte-Comision-Evaluacion-vdp', component: VdpProvisionComisionEvaluacionConsultaComponent },
            { path: 'reporte-Comision-Autorizar-vdp', component: VdpProvisionComisionAutorizarConsultaComponent },
            { path: 'reporte-Planilla-Pagos-vdp', component: VdpProcesoGeneracionPlanillaPagosComponent },
            { path: 'reporte-Asesores-Ventas-vdp', component: VdpReporteAsesoresVentasVigentesComponent },
            { path: 'reporte-ventas-comisiones-vdp-asesor', component: VdpReportVentasComisionesAsesorComponent },
            { path: 'reporte-ventas-comisiones-vdp-supervisor', component: VdpReportVentasComisionesSupervisorComponent },
            { path: 'reporte-ventas-comisiones-vdp-jefe', component: VdpReportVentasComisionesJefeComponent },
            { path: 'reporte-ventas-comisiones-vdp-soporte', component: VdpReportVentasComisionesSoporteComponent },

            //Reporte de Convenio VDP+
            { path: 'reporte-poliza-vcf', component: VcfPolicyReportComponent }, // Reporte de Convenio VDP+
            { path: 'reassing-transact', component: ReassingTransactComponent },
            {
                path: 'vidadevolucion/prospectos',
                component: QuoteTrayComponent,
                data: {
                    path: '',
                    roles: [191, 192, 194, 195],
                },
                canActivate: [VdpAuthGuard],
            },
            {
                path: 'vidadevolucion/carga-masiva',
                component: MassiveChargeTrayComponent,
            },
            {
                path: 'vidadevolucion/carga-masiva/detalle/:id',
                component: MassiveChargeDetailComponent,
            },

            {
                path: 'vidadevolucion/carga-masiva/detalle',
                component: MassiveChargeDetailComponent,
            },
            {
                path: 'vidadevolucion/prospectos/sin-asignar',
                component: QuoteTrayComponent,
                data: {
                    path: '/sin-asignar',
                    roles: [192],
                    type: 'sin-asignar',
                },
                canActivate: [VdpAuthGuard],
            },
            {
                path: 'vidadevolucion/prospectos/aprobaciones-pendientes',
                component: QuoteTrayComponent,
                data: {
                    path: '/aprobaciones-pendientes',
                    roles: [192, 197],
                },
                canActivate: [VdpAuthGuard],
            },
            {
                path: 'vidadevolucion/prospectos/aprobaciones-pendientes-riesgo',
                component: QuoteTrayComponent,
                data: {
                    path: '/aprobaciones-pendientes-riesgo',
                    roles: [193],
                },
                canActivate: [VdpAuthGuard],
            },
            {
                path: 'vidadevolucion/prospectos/aprobaciones-pendientes-bajar-score',
                component: QuoteTrayComponent,
                data: {
                    path: '/aprobaciones-pendientes-bajar-score',
                    roles: [196],
                },
                canActivate: [VdpAuthGuard],
            },
            {
                path: 'vidadevolucion/cliente/nuevo',
                component: NuevoClienteComponent,
                data: {
                    roles: [191, 192, 194, 195],
                },
                canActivate: [VdpAuthGuard],
            },
            {
                path: 'vidadevolucion/resumen',
                component: ViewQuotationComponent,
                data: {
                    roles: [191, 192, 193, 194, 195, 196, 197],
                },
                canActivate: [VdpAuthGuard],
            },
            {
                path: 'vidadevolucion/historial',
                component: SalesHistoryComponent,
                data: {
                    roles: [191, 192, 193, 194, 195, 196, 197],
                },
                canActivate: [VdpAuthGuard],
            },
            // *PORTAL DE TRAMITES
            { path: 'portal-tramites', component: BandejaTramitesComponent },
            { path: 'portal-tramites/poliza', component: SeleccionPolizaComponent },
            { path: 'portal-tramites/nuevo', component: NuevoTramiteComponent },
            { path: 'reporte-claim-vdp', component: AtpClaimReportComponent },
            { path: 'reporte-persist-vdp', component: VdpPersistReportComponent },
            {
                path: 'commission-channel',
                component: CommissionCoComponent,
                canActivate: [AuthGuardC],
            },
            {
                path: 'commission-report',
                component: CommissionReportComponent,
            },
            { path: 'reporte-claim-vdp', component: AtpClaimReportComponent },
            { path: 'reporte-persist-vdp', component: VdpPersistReportComponent },
            { path: 'reporte-tecnico', component: DescdTecnicReportComponent }, // Reporte Tecnico de Desgravamen con Devolución
            { path: 'reporte-operacion', component: DescdOperacReportComponent }, // Reporte Operaciones de Desgravamen con Devolución
            {
                path: 'reporte-facturacion',
                component: DescdFacturacionReportComponent,
            }, // Reporte Facturacion de Desgravamen con Devolución
            { path: 'reporte-convenios', component: DescdConveniosReportComponent }, // Reporte Convenios de Desgravamen con Devolución
            { path: 'reporte-comisiones', component: DescdComisionesReportComponent }, // Reporte Comisiones de Desgravamen con Devolución
            {
                path: 'reporte-comisiones-automaticas',
                component: ReporteComisionesAutomaticasComponent,
            }, // Reporte Comisiones automaticas
            {
                path: 'reporte-cuentasxcobrar',
                component: DescdCuentasxcobrarReportComponent,
            }, // Reporte CuentasxCobrar de Desgravamen con Devolución
            {
                path: 'photocheck',
                component: PhotocheckComponent,
            },

            { path: 'reporte-sucave', component: ReporteSucaveComponent },
            {
                path: 'request-reporte-sucave',
                component: RequestReporteSucaveComponent,
            },
            { path: 'request-reporte-sucave-error', component: SucaveErrorComponent },
            // {
            //     path: 'gestion-creditos',
            //     loadChildren: () =>
            //         import('./components/gestion-creditos/gestion-creditos.module').then(
            //             (m) => m.GestionCreditosModule
            //         ),
            // },
            // rentas
            { path: 'devoluciones-odinarias-rentas', component: DevolucionesOdinariasRentasComponent },
            { path: 'devoluciones-odinarias-rentas-detalle/:SCODE', component: DevolucionesOdinariasRentasDetalleComponent },
            //<INI - 26/06/2025  | NUEVO CAMPO DE FECHA DE SOLICITUD >
            { path: 'devoluciones-provision-automatica', component: DevolucionesProvisionAutomaticaComponent },
            //<FIN - 26/06/2025  | NUEVO CAMPO DE FECHA DE SOLICITUD >
            //<INI - 19/08/2025  | REPORTE DE CIERRE DEVOLUCIONES >
            { path: 'devoluciones-report-cierre', component: DevolucionesReportCierreComponent },
            //<FIN - 19/08/2025  | REPORTE DE CIERRE DEVOLUCIONES >
            // reporte tramas historicas

            {
                path: 'reporte-tramas-historicas',
                component: ReporteTramasHistoricasComponent,
            },

            // Reporte inconsistencias sanitas
            {
                path: 'reporte-inconsistencias-sanitas',
                component: ReporteInconsistenciasSanitasComponent,
            },
            { path: 'mantenimiento-planes-asistencias', component: MantenimientoPlanAsistComponent },
            // devoluciones
            { path: 'devolucion', component: DevolucionComponent },
            { path: 'correo', component: CorreoComponent },
            { path: 'reversion', component: ReversionComponent },
            { path: 'reporte-nota-credito', component: ReporteNotaCreditoComponent },
            { path: 'reportRebill', component: ReporteRefacturacion },

            // Bandeja de solicitudes
            {
                path: 'bandeja-solicitudes',
                component: BandejaSolicitudesComponent
            },

            // INTERFAZ EN LINEA - DGC 03/01/2024
            { path: 'interfaz', component: InterfazComponent },
            { path: 'interface-bankpayment', component: InterfaceBankPaymentComponent },
            { path: 'interface-bankpayment-obs', component: InterfaceBankpaymentObsComponent },
            { path: 'maintenance-suspension-periods', component: MaintenanceSuspensionPeriodsComponent },

            { path: 'inmobiliary-rentas', component: InterfaceRentasComponent },
            { path: 'interface-monitoring', component: InterfaceMonitoringComponent },
            { path: 'interface-monitoring/:id', component: InterfaceMonitoringComponent },
            { path: 'interface-dependence', component: InterfaceDependenceComponent },
            { path: 'closing-date-config', component: ClosingDateConfigComponent },
            { path: 'priority-configuration', component: PriorityConfigurationComponent },
            { path: 'module-cost-center', component: ModuleCostCenterComponent },
            { path: 'module-account-entries', component: AccountingEntriesConfigComponent },
            { path: 'module-reports-operativo-contable', component: ModuleReportsOperacionesComponent },
            { path: 'consulta-control-bancario', component: ConsultaControlBancarioComponent },
            { path: 'bulk-load-surcharges', component: BulkLoadSurchargesComponent }, //VG RQ 2024-222
            { path: 'interfaz-a-demanda', component: InterfazDemandaComponent },

            //
            //inmobiliaria
            { path: 'inmobiliary-load-massive', component: InmobiliaryLoadMassiveComponent },                                     // cargas masivas
            { path: 'inmobiliary-monitoring', component: InmobiliaryMonitoringComponent },                                        // monitoreo cargas masivas
            { path: 'inmobiliary-monitoring-view', component: InmobiliaryMonitoringViewComponent },                               // vista detalle monitoreo
            { path: 'inmobiliary-monitoring-error', component: InmobiliaryMonitoringErrorComponent },                             // errores de cargas masivas
            { path: 'inmobiliary-control-cierre', component: InmobiliaryControlCierreComponent }, // control seguimiento
            { path: 'inmobiliary-report-cierre', component: InmobiliaryReportCierreComponent }, // reporte cierre
            { path: 'inmobiliary-maintenance', component: InmobiliaryMaintenanceClientComponent },
            { path: 'inmobiliary-interface-monitoring', component: InmobiliaryInterfaceMonitoringComponent },                     // monitoreo de interfaz
            { path: 'inmobiliary-interface-monitoring/:id', component: InmobiliaryInterfaceMonitoringComponent },                 // monitoreo de interfaz con id
            { path: 'inmobiliary-module-reports-operativo-contable', component: InmobiliaryModuleReportsOperacionesComponent },   // reportes contable/operativo
            { path: 'inmobiliary-consulta-control-bancario', component: InmobiliaryConsultaControlBancarioComponent },            // monitoreo control bancario
            { path: 'inmobiliary-closing-date-config', component: InmobiliaryClosingDateConfigComponent },                        // Configuracion fechas cierre interfaz (periodos)
            { path: 'bulk-load-surcharges', component: BulkLoadSurchargesComponent }, //VG RQ 2024-222
            //reporte de ingreso DVP
            { path: 'reporte-ingresos-generacion', component: VdpIngresosReportComponent },
            { path: 'reporte-ingresos-monitoreo', component: VdpIngresosMonitoreoComponent },
            { path: '**', redirectTo: 'login' },
        ],
    },
];

@NgModule({
    imports: [RouterModule.forChild(broutes)],
    declarations: [],
    exports: [RouterModule],
    providers: [AuthGuardL, AuthGuardC],
})
export class BrokerRoutingModule {
}
