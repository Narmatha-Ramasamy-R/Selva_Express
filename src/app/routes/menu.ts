
const Master = {
    text: 'Master',
    link: '',
    icon: 'icon-home',
    submenu: [
        {
            text: 'Place',
            icon: 'icon-support',
            submenu: [
                {
                    text: 'Delivery-State',
                    link: '/delivery-state',
                },
                {
                    text: 'Country',
                    link: '/country',
                },
                {
                    text: 'Client',
                    link: '/client',
                },
                // {
                //     text: 'clearance-part',
                //     link: '/testing',        
                // },
                // {
                //     text: 'clearance-location',
                //     link: '/clearance-location',
                //     icon: 'icon-support',
                // },
                {
                    text: 'Destination',
                    link: '/destination',
                },
                {
                    text: 'Origin Branch',
                    link: '/origin-branch',
                },
                // {
                //     text: 'HAWB Allocation',
                //     link: '/hawb-allocation',
                // },
                // {
                //     text: 'parent-client',
                //     link: '/parent-client',
                //     icon: 'icon-support',
                // },   
            ],
        },
        {
            text: 'Shipment',
            link: '',
            icon: 'icon-support',
            submenu: [
                // {
                //     text: 'Airlines Details',
                //     link: '/airlines-details'

                // },
                // {
                //     text: 'Flight Details',
                //     link: '/flight-details'

                // },
                {
                    text: 'Transit Type',
                    link: '/transit-type'

                },
                {
                    text: 'VENDOR-MASTER',
                    link: '/vendormaster',
                    icon: 'icon-support',

                },
                {
                    text: 'PURCHASE MASTER',
                    link: '/vendor-master',
                    icon: 'icon-support',

                },
                {
                    text: 'AWB TYPE',
                    link: '/wantalphabet',
                    icon: 'icon-support',

                },

            ]
        },
        {
            text: 'Service Availability',
            icon: 'icon-support',
            submenu: [{
                text: 'Service Availability',
                link: '/service-availability',
            }

            ]
        },
        {
            text: 'Agent',
            link: '',
            icon: 'icon-support',
            submenu: [
                // {
                //     text: 'Agent Quotation',
                //     link: '/agent-rate'

                // },

                {
                    text: 'Dispatch Agent',
                    link: '/dispatch-agnt'

                },
                // {
                //     text: 'Purchase Rate',
                //       link: '/purchase-rate',



                //   },
            ]
        },
        {
            text: 'Organization',
            link: '',
            icon: 'icon-support',
            submenu: [
                {
                    text: 'Organization',
                    link: '/company'

                },

                {
                    text: 'Employee',
                    link: '/employee'

                },
                {
                    text: 'Department',
                    link: '/department'

                },
                {
                    text: 'Designation',
                    link: '/destination-des'

                }

            ],



        },
        {
            text: 'Consignee Details',
            link: '',
            icon: 'icon-support',
            submenu: [
                {
                    text: 'Client Consignee Mapping',
                    link: '/client-consignee'

                },

                {
                    text: 'Consignee Details',
                    link: '/origin-cus-details'

                },


            ],



        },
        // {
        //     text: 'Tariff',
        //     link: '',
        //     icon: 'icon-support',
        //     submenu: [
        //         {
        //             text: 'Rate Tariff',
        //             link: '/'

        //         },

        //         {
        //             text: 'Zone Tariff',
        //             link: '/'

        //         },
        //         {
        //             text: 'Shipper Tariff',
        //             link: '/'

        //         },


        //     ],



        // },
        {
            text: 'Unit Of Measurement',
            link: '/unit-of-measurement'

        },
        {
            text: 'Billing',
            link: '',
            icon: 'icon-support',
            submenu: [
                {
                    text: 'Charge-Type',
                    link: '/charge-type'

                },

                {
                    text: 'Charge-Name',
                    link: '/charge-name'

                },



            ],



        },
    ],


};


const Operation = {
    text: 'Operation',
    link: '',
    icon: 'icon-docs',
    submenu: [
        {
            text: 'AWB - Sales Entry',
            link: '/samplesales',
            icon: 'icon-support',

        },
        // {
        //     text: 'Delivery Note',
        //     link: '/deliveryNote',
        //     icon: 'icon-support',

        // },
        {
            text: 'Operation Status Update',
            link: '/operationstatusNew',
            icon: 'icon-support',

        },
        // {
        //     text: 'Invoice Bulk Upload',
        //     link: '/invoiceBulkUpload',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Sales Entry',
        //     link: '/customer/regular',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'AWB - Updation',
        //     link: '/auditing',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Manifest Creation',
        //     link: '/manifest-creation',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Direct Delivery Entry',
        //     link: '/direct-delivery-entry',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'DRS',
        //     link: '/drs',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Branch Inscan',
        //     link: '/branch-inscan',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Delivery Entry',
        //     link: '/delivery-entry',
        //     icon: 'icon-support',
        // },
        // {
        //     text: 'CD Entry',
        //     link: '/booking-inscan',
        //     icon: 'icon-support',
        // },
        // {
        //     text: 'Booking Inscan',
        //     link: '/booking-inscan',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Bulk Upload',
        //     link: '/bulkupload',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Client',
        //     link: '/client',  
        //     icon: 'icon-support',        
        // },
        // {
        //     text: 'Destination',
        //     link: '/destination',  
        //     icon: 'icon-support',       
        // },
        // {
        //     text: 'Employee',
        //     link: '/employee',
        //     icon: 'icon-support', 

        // },
        // {
        //     text: 'Origin-branch',
        //     link: '/origin-branch', 
        //     icon: 'icon-support',          
        // },
        // {
        //     text: 'Dispatch Agent',
        //     link: '/dispatch-agnt',
        //     icon: 'icon-support', 

        // },
        // {
        //     text: 'BULK STATUS UPDATE',
        //     link: '/manifestinscan',
        //     icon: 'icon-support', 

        // },
        // {
        //     text: 'BULK STATUS UPDATE',
        //     link: '/manifestinscan',
        //     icon: 'icon-support', 

        // },
        // {
        //     text: 'AWB - Auditing',
        //     link: '/auditing-entry',
        //     icon: 'icon-printer',


        // },

        // {
        //     text: 'AWB - Transhipment Entry',
        //     link: '/transipment',
        //     icon: 'fa-barcode',
        // },
        // {

        //             text: 'AWB - AWB-view-and-modify',
        //     link: '/cd-view-and-modify',
        //     icon: 'icon-printer',

        // }
    ],


};



const Report = {
    text: 'Report',
    link: '',
    icon: 'icon-bag',
    submenu: [
        {
            text: 'Sales Report',
            link: '/sales-report',
            icon: 'icon-support',

        },
        // {
        //     text: 'ST_Bulk Print',
        //     link: '/bulkstreport',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'ST-Quick Booking',
        //     link: '/bulkstimports',
        //     icon: 'icon-support',

        // },

        {
            text: 'Vendor Excel Upload',
            link: '/vendorinvoicereport',
            icon: 'icon-support',

        },
        // {
        //     text: 'BULK-report',
        //     link: '/bulkupload-report',
        //     icon: 'icon-support',

        // },
        {
            text: 'Invoice Weight Update',
            link: '/invoice_Weight_Update',
            icon: 'icon-support',

        },

        // {
        //     text: 'POD Report',
        //     link: '/pod-report',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'STOCK_REPORT',
        //     link: '/stock-report',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Delivery_report',
        //     link: '/delivery-newreport',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'AWB - Print Report',
        //     link: '/print-report'

        // },
        // {
        //     text: 'Transhipment Report',
        //     link: '/transhipment-report',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Agent Dispatch Report',
        //     link: '/agent-dispatch-report',
        //     icon: 'icon-support',

        // },
        //   {
        //     text: 'Manifest Report',
        //     link: '/manifest-report',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'POD Report',
        //     link: '/pod-report',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Dispatch Delivery Report',
        //     link: '/dispatch-delivery',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Booking Datewise Report',
        //     link: '/booking-datewise-report',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Purchase Report',
        //     link: '/purchasereport',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Delivery Pending Report',
        //     link: '/DeliveryPendingReport',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Outgoing Manifest Report',
        //     link: '/OutgoingManifestReport',
        //     icon: 'icon-support',

        // },
        // {
        //     text: 'Undelivered Manifest Report',
        //     link: '/UndeliveredManifestReport',
        //     icon: 'icon-support',

        // },
    ]



};
const Delivery = {
    text: 'Tracking',
    link: '',
    icon: 'fa fa-truck',
    submenu: [
        {
            text: 'Tracking',
            icon: 'icon-support',
            link: '/tracking'
        },
        //        {
        //         text: 'Operation',
        //         icon: 'icon-support',
        // submenu: [
        // {
        //     text: 'CD Entry',
        //     link: '/booking-inscan'

        // },
        // {
        //     text: 'Booking Inscan',
        //     link: '/booking-inscan'

        // },
        // {
        //     text: 'Manifest Creation',
        //     link: '/manifest-creation'

        // },
        // {
        //     text: 'Branch Inscan',
        //     link: '/branch-inscan'

        // },                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      

        // {
        //     text: 'Delivery Entry',
        //     link: '/delivery-entry'

        // },
        //    ] },
        //    {
        //     text: 'Report',
        //     icon: 'icon-support',
        // submenu: [
        // {
        //     text: 'Manifest Report',
        //     link: '/manifest-report'

        // },
        // {
        //     text: 'POD Report',
        //     link: '/pod-report'

        // },
        // {
        //     text: 'Dispatch Delivery Report',
        //     link: '/dispatch-delivery'

        // },
        // ] },
        // {
        //     text: 'Tracking',
        //     icon: 'icon-support',
        // submenu: [
        // {
        //     text: 'Tracking',
        //     link: '/tracking'

        // },

        // ] }
    ]

}
const headingMain = {
    text: 'Main Navigation',
    heading: true
};

const headingComponents = {
    text: 'Components',
    heading: true
};

const headingMore = {
    text: 'More',
    heading: true
};

export const menu = [
    Master,
    Operation,
    Report,
    Delivery,



];
