sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], (Controller,JSONModel,MessageToast,MessageBox) => {
    "use strict";

    return Controller.extend("btp.smartcontrolappexplorthroughv2.controller.View1", {
            onInit: function () {
                    var oDataModel = this.getOwnerComponent().getModel();  
                    var sPath = "/employee"; 
                    var that = this;
                    // Manual read (optional - SmartTable already binds automatically)
                oDataModel.read(sPath, {
                    success: function (oData) {
                        var oModel = new sap.ui.model.json.JSONModel(oData.results);
                        that.getView().setModel(oModel, "LocalEmployees");  // for custom KPI, charts etc.
                        sap.m.MessageToast.show("Employee data loaded successfully!");
                    },
                    error: function (oError) {
                        sap.m.MessageToast.show("Failed to load employee data.");
                        console.error("OData Read Error:", oError);
                    }
                });

            },
            // onBeforeExport: function (oEvt) {
            //     var mExcelSettings = oEvt.getParameter("exportSettings");
            //     mExcelSettings.worker = false;
            // }


    });
});