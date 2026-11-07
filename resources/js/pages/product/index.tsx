import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Head, Link, router, usePage } from "@inertiajs/react";
import { useState } from "react";

type Product = {
    id: number;
    name: string;
    slug: string;
    price: number;
    stock: number;
};

type PaginatedProducts = {
    data: Product[];
    current_page: number;
    last_page: number;
    next_page_url: string | null;
    prev_page_url: string | null;
    total: number;
    per_page: number;
};

interface Props {
    products: PaginatedProducts;
    filters: {
        search: string | null;
    };
    flash?: {
        success?: string | null;
        error?: string | null;
    };
}

export default function Index({ products, filters, flash }: Props) {
    const [search, setSearch] = useState(filters.search ?? "");
    const pageProps = usePage<{ flash?: { success?: string; error?: string } }>().props;
    const errorMessage = flash?.error || pageProps.flash?.error;
    const successMessage = flash?.success || pageProps.flash?.success;

    const visitPage = (url: string | null) => {
        if (!url) return;
        router.visit(url, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const handleDelete = (id: number, name: string) => {
        if (window.confirm(`Apakah Anda yakin ingin menghapus produk "${name}"?`)) {
            router.delete(`/product/${id}`, {
                preserveScroll: true,
                preserveState: true,
            });
        }
    };

    return (
        <>
            <Head title="Product Management" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div>
                    <div className="my-4">
                        <h1 className="text-2xl font-bold">Daftar Produk</h1>
                    </div>
                    <div className="my-4">
                        <p>Total Produk: {products.total}</p>
                    </div>
                    {successMessage && (
                        <div className="mb-4 rounded-md bg-green-500/15 p-3 text-sm text-green-600">
                            {successMessage}
                        </div>
                    )}
                    {errorMessage && (
                        <div className="mb-4 rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                            {errorMessage}
                        </div>
                    )}

                    <div className="flex items-center justify-between gap-4">
                        <Input
                            className="w-full max-w-sm"
                            value={search}
                            placeholder="Cari Produk..."
                            onChange={(event) => {
                                const value = event.target.value;
                                setSearch(value);
                                router.get(
                                    "/product",
                                    { search: value },
                                    { preserveState: true, replace: true }
                                );
                            }}
                        />

                        <Button
                            render={<Link href="/product/create" />}
                            nativeButton={false}
                        >
                            Tambah Produk
                        </Button>
                    </div>

                    <Table className="mt-4">
                        <TableHeader>
                            <TableRow>
                                <TableHead>No</TableHead>
                                <TableHead>Nama Produk</TableHead>
                                <TableHead>Harga</TableHead>
                                <TableHead>Stok</TableHead>
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.data.length > 0 ? (
                                products.data.map((product, index) => (
                                    <TableRow key={product.id}>
                                        <TableCell>
                                            {(products.current_page - 1) * products.per_page + index + 1}
                                        </TableCell>
                                        <TableCell>{product.name}</TableCell>
                                        <TableCell>
                                            Rp {Number(product.price).toLocaleString("id-ID")}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={product.stock > 0 ? "outline" : "destructive"}>
                                                {product.stock > 0 ? `${product.stock} Tersedia` : "Habis"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    render={<Link href={`/product/${product.id}/edit`} />}
                                                    nativeButton={false}
                                                >
                                                    Edit
                                                </Button>

                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => handleDelete(product.id, product.name)}
                                                >
                                                    Hapus
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="h-24 text-center text-muted-foreground"
                                    >
                                        Produk tidak ditemukan.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>

                    <div className="flex items-center justify-between gap-4 border-t pt-4 mt-4">
                        <p className="text-sm text-muted-foreground">
                            Halaman {products.current_page} dari {products.last_page}
                        </p>

                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                disabled={!products.prev_page_url}
                                onClick={() => visitPage(products.prev_page_url)}
                            >
                                Previous
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                disabled={!products.next_page_url}
                                onClick={() => visitPage(products.next_page_url)}
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: "Product Management",
            href: "/products",
        },
    ],
};
