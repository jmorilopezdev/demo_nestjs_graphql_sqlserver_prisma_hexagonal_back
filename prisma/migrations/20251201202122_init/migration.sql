BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[Factura] (
    [id] INT NOT NULL IDENTITY(1,1),
    [numero] NVARCHAR(1000) NOT NULL,
    [fecha] DATETIME2 NOT NULL,
    [total] FLOAT(53) NOT NULL,
    CONSTRAINT [Factura_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[DetalleFactura] (
    [id] INT NOT NULL IDENTITY(1,1),
    [facturaId] INT NOT NULL,
    [descripcion] NVARCHAR(1000) NOT NULL,
    [cantidad] INT NOT NULL,
    [precio] FLOAT(53) NOT NULL,
    CONSTRAINT [DetalleFactura_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- AddForeignKey
ALTER TABLE [dbo].[DetalleFactura] ADD CONSTRAINT [DetalleFactura_facturaId_fkey] FOREIGN KEY ([facturaId]) REFERENCES [dbo].[Factura]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
