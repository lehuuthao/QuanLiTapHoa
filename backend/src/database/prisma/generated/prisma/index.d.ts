
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model ChiTietHoaDon
 * 
 */
export type ChiTietHoaDon = $Result.DefaultSelection<Prisma.$ChiTietHoaDonPayload>
/**
 * Model ChiTietPhieuNhap
 * 
 */
export type ChiTietPhieuNhap = $Result.DefaultSelection<Prisma.$ChiTietPhieuNhapPayload>
/**
 * Model DanhMuc
 * 
 */
export type DanhMuc = $Result.DefaultSelection<Prisma.$DanhMucPayload>
/**
 * Model HoaDonBan
 * 
 */
export type HoaDonBan = $Result.DefaultSelection<Prisma.$HoaDonBanPayload>
/**
 * Model KhachHang
 * 
 */
export type KhachHang = $Result.DefaultSelection<Prisma.$KhachHangPayload>
/**
 * Model NguoiDung
 * 
 */
export type NguoiDung = $Result.DefaultSelection<Prisma.$NguoiDungPayload>
/**
 * Model NhaCungCap
 * 
 */
export type NhaCungCap = $Result.DefaultSelection<Prisma.$NhaCungCapPayload>
/**
 * Model PhieuNhapKho
 * 
 */
export type PhieuNhapKho = $Result.DefaultSelection<Prisma.$PhieuNhapKhoPayload>
/**
 * Model SanPham
 * 
 */
export type SanPham = $Result.DefaultSelection<Prisma.$SanPhamPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const isGender: {
  NAM: 'NAM',
  NU: 'NU',
  KHAC: 'KHAC'
};

export type isGender = (typeof isGender)[keyof typeof isGender]


export const VaiTro: {
  QUAN_TRI: 'QUAN_TRI',
  THU_NGAN: 'THU_NGAN'
};

export type VaiTro = (typeof VaiTro)[keyof typeof VaiTro]


export const loaiXh: {
  Facebook: 'Facebook',
  Zalo: 'Zalo',
  Instagram: 'Instagram',
  Tiktok: 'Tiktok'
};

export type loaiXh = (typeof loaiXh)[keyof typeof loaiXh]

}

export type isGender = $Enums.isGender

export const isGender: typeof $Enums.isGender

export type VaiTro = $Enums.VaiTro

export const VaiTro: typeof $Enums.VaiTro

export type loaiXh = $Enums.loaiXh

export const loaiXh: typeof $Enums.loaiXh

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more ChiTietHoaDons
 * const chiTietHoaDons = await prisma.chiTietHoaDon.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more ChiTietHoaDons
   * const chiTietHoaDons = await prisma.chiTietHoaDon.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P]): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number }): $Utils.JsPromise<R>

  /**
   * Executes a raw MongoDB command and returns the result of it.
   * @example
   * ```
   * const user = await prisma.$runCommandRaw({
   *   aggregate: 'User',
   *   pipeline: [{ $match: { name: 'Bob' } }, { $project: { email: true, _id: false } }],
   *   explain: false,
   * })
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $runCommandRaw(command: Prisma.InputJsonObject): Prisma.PrismaPromise<Prisma.JsonObject>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.chiTietHoaDon`: Exposes CRUD operations for the **ChiTietHoaDon** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ChiTietHoaDons
    * const chiTietHoaDons = await prisma.chiTietHoaDon.findMany()
    * ```
    */
  get chiTietHoaDon(): Prisma.ChiTietHoaDonDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chiTietPhieuNhap`: Exposes CRUD operations for the **ChiTietPhieuNhap** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ChiTietPhieuNhaps
    * const chiTietPhieuNhaps = await prisma.chiTietPhieuNhap.findMany()
    * ```
    */
  get chiTietPhieuNhap(): Prisma.ChiTietPhieuNhapDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.danhMuc`: Exposes CRUD operations for the **DanhMuc** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DanhMucs
    * const danhMucs = await prisma.danhMuc.findMany()
    * ```
    */
  get danhMuc(): Prisma.DanhMucDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.hoaDonBan`: Exposes CRUD operations for the **HoaDonBan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HoaDonBans
    * const hoaDonBans = await prisma.hoaDonBan.findMany()
    * ```
    */
  get hoaDonBan(): Prisma.HoaDonBanDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.khachHang`: Exposes CRUD operations for the **KhachHang** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more KhachHangs
    * const khachHangs = await prisma.khachHang.findMany()
    * ```
    */
  get khachHang(): Prisma.KhachHangDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.nguoiDung`: Exposes CRUD operations for the **NguoiDung** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NguoiDungs
    * const nguoiDungs = await prisma.nguoiDung.findMany()
    * ```
    */
  get nguoiDung(): Prisma.NguoiDungDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.nhaCungCap`: Exposes CRUD operations for the **NhaCungCap** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NhaCungCaps
    * const nhaCungCaps = await prisma.nhaCungCap.findMany()
    * ```
    */
  get nhaCungCap(): Prisma.NhaCungCapDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.phieuNhapKho`: Exposes CRUD operations for the **PhieuNhapKho** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PhieuNhapKhos
    * const phieuNhapKhos = await prisma.phieuNhapKho.findMany()
    * ```
    */
  get phieuNhapKho(): Prisma.PhieuNhapKhoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sanPham`: Exposes CRUD operations for the **SanPham** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SanPhams
    * const sanPhams = await prisma.sanPham.findMany()
    * ```
    */
  get sanPham(): Prisma.SanPhamDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    ChiTietHoaDon: 'ChiTietHoaDon',
    ChiTietPhieuNhap: 'ChiTietPhieuNhap',
    DanhMuc: 'DanhMuc',
    HoaDonBan: 'HoaDonBan',
    KhachHang: 'KhachHang',
    NguoiDung: 'NguoiDung',
    NhaCungCap: 'NhaCungCap',
    PhieuNhapKho: 'PhieuNhapKho',
    SanPham: 'SanPham'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "chiTietHoaDon" | "chiTietPhieuNhap" | "danhMuc" | "hoaDonBan" | "khachHang" | "nguoiDung" | "nhaCungCap" | "phieuNhapKho" | "sanPham"
      txIsolationLevel: never
    }
    model: {
      ChiTietHoaDon: {
        payload: Prisma.$ChiTietHoaDonPayload<ExtArgs>
        fields: Prisma.ChiTietHoaDonFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ChiTietHoaDonFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietHoaDonPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ChiTietHoaDonFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietHoaDonPayload>
          }
          findFirst: {
            args: Prisma.ChiTietHoaDonFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietHoaDonPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ChiTietHoaDonFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietHoaDonPayload>
          }
          findMany: {
            args: Prisma.ChiTietHoaDonFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietHoaDonPayload>[]
          }
          create: {
            args: Prisma.ChiTietHoaDonCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietHoaDonPayload>
          }
          createMany: {
            args: Prisma.ChiTietHoaDonCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ChiTietHoaDonDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietHoaDonPayload>
          }
          update: {
            args: Prisma.ChiTietHoaDonUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietHoaDonPayload>
          }
          deleteMany: {
            args: Prisma.ChiTietHoaDonDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ChiTietHoaDonUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ChiTietHoaDonUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietHoaDonPayload>
          }
          aggregate: {
            args: Prisma.ChiTietHoaDonAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChiTietHoaDon>
          }
          groupBy: {
            args: Prisma.ChiTietHoaDonGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChiTietHoaDonGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.ChiTietHoaDonFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.ChiTietHoaDonAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.ChiTietHoaDonCountArgs<ExtArgs>
            result: $Utils.Optional<ChiTietHoaDonCountAggregateOutputType> | number
          }
        }
      }
      ChiTietPhieuNhap: {
        payload: Prisma.$ChiTietPhieuNhapPayload<ExtArgs>
        fields: Prisma.ChiTietPhieuNhapFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ChiTietPhieuNhapFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietPhieuNhapPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ChiTietPhieuNhapFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietPhieuNhapPayload>
          }
          findFirst: {
            args: Prisma.ChiTietPhieuNhapFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietPhieuNhapPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ChiTietPhieuNhapFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietPhieuNhapPayload>
          }
          findMany: {
            args: Prisma.ChiTietPhieuNhapFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietPhieuNhapPayload>[]
          }
          create: {
            args: Prisma.ChiTietPhieuNhapCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietPhieuNhapPayload>
          }
          createMany: {
            args: Prisma.ChiTietPhieuNhapCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ChiTietPhieuNhapDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietPhieuNhapPayload>
          }
          update: {
            args: Prisma.ChiTietPhieuNhapUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietPhieuNhapPayload>
          }
          deleteMany: {
            args: Prisma.ChiTietPhieuNhapDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ChiTietPhieuNhapUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ChiTietPhieuNhapUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChiTietPhieuNhapPayload>
          }
          aggregate: {
            args: Prisma.ChiTietPhieuNhapAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChiTietPhieuNhap>
          }
          groupBy: {
            args: Prisma.ChiTietPhieuNhapGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChiTietPhieuNhapGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.ChiTietPhieuNhapFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.ChiTietPhieuNhapAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.ChiTietPhieuNhapCountArgs<ExtArgs>
            result: $Utils.Optional<ChiTietPhieuNhapCountAggregateOutputType> | number
          }
        }
      }
      DanhMuc: {
        payload: Prisma.$DanhMucPayload<ExtArgs>
        fields: Prisma.DanhMucFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DanhMucFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DanhMucPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DanhMucFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DanhMucPayload>
          }
          findFirst: {
            args: Prisma.DanhMucFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DanhMucPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DanhMucFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DanhMucPayload>
          }
          findMany: {
            args: Prisma.DanhMucFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DanhMucPayload>[]
          }
          create: {
            args: Prisma.DanhMucCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DanhMucPayload>
          }
          createMany: {
            args: Prisma.DanhMucCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.DanhMucDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DanhMucPayload>
          }
          update: {
            args: Prisma.DanhMucUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DanhMucPayload>
          }
          deleteMany: {
            args: Prisma.DanhMucDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DanhMucUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DanhMucUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DanhMucPayload>
          }
          aggregate: {
            args: Prisma.DanhMucAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDanhMuc>
          }
          groupBy: {
            args: Prisma.DanhMucGroupByArgs<ExtArgs>
            result: $Utils.Optional<DanhMucGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.DanhMucFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.DanhMucAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.DanhMucCountArgs<ExtArgs>
            result: $Utils.Optional<DanhMucCountAggregateOutputType> | number
          }
        }
      }
      HoaDonBan: {
        payload: Prisma.$HoaDonBanPayload<ExtArgs>
        fields: Prisma.HoaDonBanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HoaDonBanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HoaDonBanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HoaDonBanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HoaDonBanPayload>
          }
          findFirst: {
            args: Prisma.HoaDonBanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HoaDonBanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HoaDonBanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HoaDonBanPayload>
          }
          findMany: {
            args: Prisma.HoaDonBanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HoaDonBanPayload>[]
          }
          create: {
            args: Prisma.HoaDonBanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HoaDonBanPayload>
          }
          createMany: {
            args: Prisma.HoaDonBanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.HoaDonBanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HoaDonBanPayload>
          }
          update: {
            args: Prisma.HoaDonBanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HoaDonBanPayload>
          }
          deleteMany: {
            args: Prisma.HoaDonBanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HoaDonBanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.HoaDonBanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HoaDonBanPayload>
          }
          aggregate: {
            args: Prisma.HoaDonBanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHoaDonBan>
          }
          groupBy: {
            args: Prisma.HoaDonBanGroupByArgs<ExtArgs>
            result: $Utils.Optional<HoaDonBanGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.HoaDonBanFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.HoaDonBanAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.HoaDonBanCountArgs<ExtArgs>
            result: $Utils.Optional<HoaDonBanCountAggregateOutputType> | number
          }
        }
      }
      KhachHang: {
        payload: Prisma.$KhachHangPayload<ExtArgs>
        fields: Prisma.KhachHangFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KhachHangFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KhachHangPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KhachHangFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KhachHangPayload>
          }
          findFirst: {
            args: Prisma.KhachHangFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KhachHangPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KhachHangFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KhachHangPayload>
          }
          findMany: {
            args: Prisma.KhachHangFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KhachHangPayload>[]
          }
          create: {
            args: Prisma.KhachHangCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KhachHangPayload>
          }
          createMany: {
            args: Prisma.KhachHangCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.KhachHangDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KhachHangPayload>
          }
          update: {
            args: Prisma.KhachHangUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KhachHangPayload>
          }
          deleteMany: {
            args: Prisma.KhachHangDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KhachHangUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.KhachHangUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KhachHangPayload>
          }
          aggregate: {
            args: Prisma.KhachHangAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKhachHang>
          }
          groupBy: {
            args: Prisma.KhachHangGroupByArgs<ExtArgs>
            result: $Utils.Optional<KhachHangGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.KhachHangFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.KhachHangAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.KhachHangCountArgs<ExtArgs>
            result: $Utils.Optional<KhachHangCountAggregateOutputType> | number
          }
        }
      }
      NguoiDung: {
        payload: Prisma.$NguoiDungPayload<ExtArgs>
        fields: Prisma.NguoiDungFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NguoiDungFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NguoiDungPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NguoiDungFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NguoiDungPayload>
          }
          findFirst: {
            args: Prisma.NguoiDungFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NguoiDungPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NguoiDungFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NguoiDungPayload>
          }
          findMany: {
            args: Prisma.NguoiDungFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NguoiDungPayload>[]
          }
          create: {
            args: Prisma.NguoiDungCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NguoiDungPayload>
          }
          createMany: {
            args: Prisma.NguoiDungCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.NguoiDungDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NguoiDungPayload>
          }
          update: {
            args: Prisma.NguoiDungUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NguoiDungPayload>
          }
          deleteMany: {
            args: Prisma.NguoiDungDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NguoiDungUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.NguoiDungUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NguoiDungPayload>
          }
          aggregate: {
            args: Prisma.NguoiDungAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNguoiDung>
          }
          groupBy: {
            args: Prisma.NguoiDungGroupByArgs<ExtArgs>
            result: $Utils.Optional<NguoiDungGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.NguoiDungFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.NguoiDungAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.NguoiDungCountArgs<ExtArgs>
            result: $Utils.Optional<NguoiDungCountAggregateOutputType> | number
          }
        }
      }
      NhaCungCap: {
        payload: Prisma.$NhaCungCapPayload<ExtArgs>
        fields: Prisma.NhaCungCapFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NhaCungCapFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NhaCungCapPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NhaCungCapFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NhaCungCapPayload>
          }
          findFirst: {
            args: Prisma.NhaCungCapFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NhaCungCapPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NhaCungCapFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NhaCungCapPayload>
          }
          findMany: {
            args: Prisma.NhaCungCapFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NhaCungCapPayload>[]
          }
          create: {
            args: Prisma.NhaCungCapCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NhaCungCapPayload>
          }
          createMany: {
            args: Prisma.NhaCungCapCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.NhaCungCapDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NhaCungCapPayload>
          }
          update: {
            args: Prisma.NhaCungCapUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NhaCungCapPayload>
          }
          deleteMany: {
            args: Prisma.NhaCungCapDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NhaCungCapUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.NhaCungCapUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NhaCungCapPayload>
          }
          aggregate: {
            args: Prisma.NhaCungCapAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNhaCungCap>
          }
          groupBy: {
            args: Prisma.NhaCungCapGroupByArgs<ExtArgs>
            result: $Utils.Optional<NhaCungCapGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.NhaCungCapFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.NhaCungCapAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.NhaCungCapCountArgs<ExtArgs>
            result: $Utils.Optional<NhaCungCapCountAggregateOutputType> | number
          }
        }
      }
      PhieuNhapKho: {
        payload: Prisma.$PhieuNhapKhoPayload<ExtArgs>
        fields: Prisma.PhieuNhapKhoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PhieuNhapKhoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhieuNhapKhoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PhieuNhapKhoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhieuNhapKhoPayload>
          }
          findFirst: {
            args: Prisma.PhieuNhapKhoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhieuNhapKhoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PhieuNhapKhoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhieuNhapKhoPayload>
          }
          findMany: {
            args: Prisma.PhieuNhapKhoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhieuNhapKhoPayload>[]
          }
          create: {
            args: Prisma.PhieuNhapKhoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhieuNhapKhoPayload>
          }
          createMany: {
            args: Prisma.PhieuNhapKhoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PhieuNhapKhoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhieuNhapKhoPayload>
          }
          update: {
            args: Prisma.PhieuNhapKhoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhieuNhapKhoPayload>
          }
          deleteMany: {
            args: Prisma.PhieuNhapKhoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PhieuNhapKhoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PhieuNhapKhoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhieuNhapKhoPayload>
          }
          aggregate: {
            args: Prisma.PhieuNhapKhoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePhieuNhapKho>
          }
          groupBy: {
            args: Prisma.PhieuNhapKhoGroupByArgs<ExtArgs>
            result: $Utils.Optional<PhieuNhapKhoGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.PhieuNhapKhoFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.PhieuNhapKhoAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.PhieuNhapKhoCountArgs<ExtArgs>
            result: $Utils.Optional<PhieuNhapKhoCountAggregateOutputType> | number
          }
        }
      }
      SanPham: {
        payload: Prisma.$SanPhamPayload<ExtArgs>
        fields: Prisma.SanPhamFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SanPhamFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SanPhamPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SanPhamFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SanPhamPayload>
          }
          findFirst: {
            args: Prisma.SanPhamFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SanPhamPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SanPhamFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SanPhamPayload>
          }
          findMany: {
            args: Prisma.SanPhamFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SanPhamPayload>[]
          }
          create: {
            args: Prisma.SanPhamCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SanPhamPayload>
          }
          createMany: {
            args: Prisma.SanPhamCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.SanPhamDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SanPhamPayload>
          }
          update: {
            args: Prisma.SanPhamUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SanPhamPayload>
          }
          deleteMany: {
            args: Prisma.SanPhamDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SanPhamUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SanPhamUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SanPhamPayload>
          }
          aggregate: {
            args: Prisma.SanPhamAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSanPham>
          }
          groupBy: {
            args: Prisma.SanPhamGroupByArgs<ExtArgs>
            result: $Utils.Optional<SanPhamGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.SanPhamFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.SanPhamAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.SanPhamCountArgs<ExtArgs>
            result: $Utils.Optional<SanPhamCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $runCommandRaw: {
          args: Prisma.InputJsonObject,
          result: Prisma.JsonObject
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    chiTietHoaDon?: ChiTietHoaDonOmit
    chiTietPhieuNhap?: ChiTietPhieuNhapOmit
    danhMuc?: DanhMucOmit
    hoaDonBan?: HoaDonBanOmit
    khachHang?: KhachHangOmit
    nguoiDung?: NguoiDungOmit
    nhaCungCap?: NhaCungCapOmit
    phieuNhapKho?: PhieuNhapKhoOmit
    sanPham?: SanPhamOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type DanhMucCountOutputType
   */

  export type DanhMucCountOutputType = {
    san_phams: number
  }

  export type DanhMucCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    san_phams?: boolean | DanhMucCountOutputTypeCountSan_phamsArgs
  }

  // Custom InputTypes
  /**
   * DanhMucCountOutputType without action
   */
  export type DanhMucCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMucCountOutputType
     */
    select?: DanhMucCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DanhMucCountOutputType without action
   */
  export type DanhMucCountOutputTypeCountSan_phamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SanPhamWhereInput
  }


  /**
   * Count Type HoaDonBanCountOutputType
   */

  export type HoaDonBanCountOutputType = {
    chi_tiet_hoa_dons: number
  }

  export type HoaDonBanCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chi_tiet_hoa_dons?: boolean | HoaDonBanCountOutputTypeCountChi_tiet_hoa_donsArgs
  }

  // Custom InputTypes
  /**
   * HoaDonBanCountOutputType without action
   */
  export type HoaDonBanCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBanCountOutputType
     */
    select?: HoaDonBanCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * HoaDonBanCountOutputType without action
   */
  export type HoaDonBanCountOutputTypeCountChi_tiet_hoa_donsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChiTietHoaDonWhereInput
  }


  /**
   * Count Type KhachHangCountOutputType
   */

  export type KhachHangCountOutputType = {
    hoa_don_bans: number
  }

  export type KhachHangCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    hoa_don_bans?: boolean | KhachHangCountOutputTypeCountHoa_don_bansArgs
  }

  // Custom InputTypes
  /**
   * KhachHangCountOutputType without action
   */
  export type KhachHangCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHangCountOutputType
     */
    select?: KhachHangCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * KhachHangCountOutputType without action
   */
  export type KhachHangCountOutputTypeCountHoa_don_bansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HoaDonBanWhereInput
  }


  /**
   * Count Type NguoiDungCountOutputType
   */

  export type NguoiDungCountOutputType = {
    phieu_nhap_khos: number
    hoa_don_bans: number
  }

  export type NguoiDungCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    phieu_nhap_khos?: boolean | NguoiDungCountOutputTypeCountPhieu_nhap_khosArgs
    hoa_don_bans?: boolean | NguoiDungCountOutputTypeCountHoa_don_bansArgs
  }

  // Custom InputTypes
  /**
   * NguoiDungCountOutputType without action
   */
  export type NguoiDungCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDungCountOutputType
     */
    select?: NguoiDungCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * NguoiDungCountOutputType without action
   */
  export type NguoiDungCountOutputTypeCountPhieu_nhap_khosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PhieuNhapKhoWhereInput
  }

  /**
   * NguoiDungCountOutputType without action
   */
  export type NguoiDungCountOutputTypeCountHoa_don_bansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HoaDonBanWhereInput
  }


  /**
   * Count Type NhaCungCapCountOutputType
   */

  export type NhaCungCapCountOutputType = {
    san_phams: number
    phieu_nhap_khos: number
  }

  export type NhaCungCapCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    san_phams?: boolean | NhaCungCapCountOutputTypeCountSan_phamsArgs
    phieu_nhap_khos?: boolean | NhaCungCapCountOutputTypeCountPhieu_nhap_khosArgs
  }

  // Custom InputTypes
  /**
   * NhaCungCapCountOutputType without action
   */
  export type NhaCungCapCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCapCountOutputType
     */
    select?: NhaCungCapCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * NhaCungCapCountOutputType without action
   */
  export type NhaCungCapCountOutputTypeCountSan_phamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SanPhamWhereInput
  }

  /**
   * NhaCungCapCountOutputType without action
   */
  export type NhaCungCapCountOutputTypeCountPhieu_nhap_khosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PhieuNhapKhoWhereInput
  }


  /**
   * Count Type PhieuNhapKhoCountOutputType
   */

  export type PhieuNhapKhoCountOutputType = {
    chi_tiet_phieu_nhaps: number
  }

  export type PhieuNhapKhoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chi_tiet_phieu_nhaps?: boolean | PhieuNhapKhoCountOutputTypeCountChi_tiet_phieu_nhapsArgs
  }

  // Custom InputTypes
  /**
   * PhieuNhapKhoCountOutputType without action
   */
  export type PhieuNhapKhoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKhoCountOutputType
     */
    select?: PhieuNhapKhoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PhieuNhapKhoCountOutputType without action
   */
  export type PhieuNhapKhoCountOutputTypeCountChi_tiet_phieu_nhapsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChiTietPhieuNhapWhereInput
  }


  /**
   * Count Type SanPhamCountOutputType
   */

  export type SanPhamCountOutputType = {
    chi_tiet_phieu_nhaps: number
    chi_tiet_hoa_dons: number
  }

  export type SanPhamCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chi_tiet_phieu_nhaps?: boolean | SanPhamCountOutputTypeCountChi_tiet_phieu_nhapsArgs
    chi_tiet_hoa_dons?: boolean | SanPhamCountOutputTypeCountChi_tiet_hoa_donsArgs
  }

  // Custom InputTypes
  /**
   * SanPhamCountOutputType without action
   */
  export type SanPhamCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPhamCountOutputType
     */
    select?: SanPhamCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SanPhamCountOutputType without action
   */
  export type SanPhamCountOutputTypeCountChi_tiet_phieu_nhapsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChiTietPhieuNhapWhereInput
  }

  /**
   * SanPhamCountOutputType without action
   */
  export type SanPhamCountOutputTypeCountChi_tiet_hoa_donsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChiTietHoaDonWhereInput
  }


  /**
   * Models
   */

  /**
   * Model ChiTietHoaDon
   */

  export type AggregateChiTietHoaDon = {
    _count: ChiTietHoaDonCountAggregateOutputType | null
    _avg: ChiTietHoaDonAvgAggregateOutputType | null
    _sum: ChiTietHoaDonSumAggregateOutputType | null
    _min: ChiTietHoaDonMinAggregateOutputType | null
    _max: ChiTietHoaDonMaxAggregateOutputType | null
  }

  export type ChiTietHoaDonAvgAggregateOutputType = {
    so_luong: number | null
    gia_ban_thuc_te: number | null
  }

  export type ChiTietHoaDonSumAggregateOutputType = {
    so_luong: number | null
    gia_ban_thuc_te: number | null
  }

  export type ChiTietHoaDonMinAggregateOutputType = {
    id: string | null
    id_hoa_don: string | null
    id_san_pham: string | null
    so_luong: number | null
    gia_ban_thuc_te: number | null
  }

  export type ChiTietHoaDonMaxAggregateOutputType = {
    id: string | null
    id_hoa_don: string | null
    id_san_pham: string | null
    so_luong: number | null
    gia_ban_thuc_te: number | null
  }

  export type ChiTietHoaDonCountAggregateOutputType = {
    id: number
    id_hoa_don: number
    id_san_pham: number
    so_luong: number
    gia_ban_thuc_te: number
    _all: number
  }


  export type ChiTietHoaDonAvgAggregateInputType = {
    so_luong?: true
    gia_ban_thuc_te?: true
  }

  export type ChiTietHoaDonSumAggregateInputType = {
    so_luong?: true
    gia_ban_thuc_te?: true
  }

  export type ChiTietHoaDonMinAggregateInputType = {
    id?: true
    id_hoa_don?: true
    id_san_pham?: true
    so_luong?: true
    gia_ban_thuc_te?: true
  }

  export type ChiTietHoaDonMaxAggregateInputType = {
    id?: true
    id_hoa_don?: true
    id_san_pham?: true
    so_luong?: true
    gia_ban_thuc_te?: true
  }

  export type ChiTietHoaDonCountAggregateInputType = {
    id?: true
    id_hoa_don?: true
    id_san_pham?: true
    so_luong?: true
    gia_ban_thuc_te?: true
    _all?: true
  }

  export type ChiTietHoaDonAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChiTietHoaDon to aggregate.
     */
    where?: ChiTietHoaDonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChiTietHoaDons to fetch.
     */
    orderBy?: ChiTietHoaDonOrderByWithRelationInput | ChiTietHoaDonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ChiTietHoaDonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChiTietHoaDons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChiTietHoaDons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ChiTietHoaDons
    **/
    _count?: true | ChiTietHoaDonCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChiTietHoaDonAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChiTietHoaDonSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChiTietHoaDonMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChiTietHoaDonMaxAggregateInputType
  }

  export type GetChiTietHoaDonAggregateType<T extends ChiTietHoaDonAggregateArgs> = {
        [P in keyof T & keyof AggregateChiTietHoaDon]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChiTietHoaDon[P]>
      : GetScalarType<T[P], AggregateChiTietHoaDon[P]>
  }




  export type ChiTietHoaDonGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChiTietHoaDonWhereInput
    orderBy?: ChiTietHoaDonOrderByWithAggregationInput | ChiTietHoaDonOrderByWithAggregationInput[]
    by: ChiTietHoaDonScalarFieldEnum[] | ChiTietHoaDonScalarFieldEnum
    having?: ChiTietHoaDonScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChiTietHoaDonCountAggregateInputType | true
    _avg?: ChiTietHoaDonAvgAggregateInputType
    _sum?: ChiTietHoaDonSumAggregateInputType
    _min?: ChiTietHoaDonMinAggregateInputType
    _max?: ChiTietHoaDonMaxAggregateInputType
  }

  export type ChiTietHoaDonGroupByOutputType = {
    id: string
    id_hoa_don: string
    id_san_pham: string
    so_luong: number
    gia_ban_thuc_te: number
    _count: ChiTietHoaDonCountAggregateOutputType | null
    _avg: ChiTietHoaDonAvgAggregateOutputType | null
    _sum: ChiTietHoaDonSumAggregateOutputType | null
    _min: ChiTietHoaDonMinAggregateOutputType | null
    _max: ChiTietHoaDonMaxAggregateOutputType | null
  }

  type GetChiTietHoaDonGroupByPayload<T extends ChiTietHoaDonGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChiTietHoaDonGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChiTietHoaDonGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChiTietHoaDonGroupByOutputType[P]>
            : GetScalarType<T[P], ChiTietHoaDonGroupByOutputType[P]>
        }
      >
    >


  export type ChiTietHoaDonSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_hoa_don?: boolean
    id_san_pham?: boolean
    so_luong?: boolean
    gia_ban_thuc_te?: boolean
    hoa_don_ban?: boolean | HoaDonBanDefaultArgs<ExtArgs>
    san_pham?: boolean | SanPhamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chiTietHoaDon"]>



  export type ChiTietHoaDonSelectScalar = {
    id?: boolean
    id_hoa_don?: boolean
    id_san_pham?: boolean
    so_luong?: boolean
    gia_ban_thuc_te?: boolean
  }

  export type ChiTietHoaDonOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "id_hoa_don" | "id_san_pham" | "so_luong" | "gia_ban_thuc_te", ExtArgs["result"]["chiTietHoaDon"]>
  export type ChiTietHoaDonInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    hoa_don_ban?: boolean | HoaDonBanDefaultArgs<ExtArgs>
    san_pham?: boolean | SanPhamDefaultArgs<ExtArgs>
  }

  export type $ChiTietHoaDonPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ChiTietHoaDon"
    objects: {
      hoa_don_ban: Prisma.$HoaDonBanPayload<ExtArgs>
      san_pham: Prisma.$SanPhamPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      id_hoa_don: string
      id_san_pham: string
      so_luong: number
      gia_ban_thuc_te: number
    }, ExtArgs["result"]["chiTietHoaDon"]>
    composites: {}
  }

  type ChiTietHoaDonGetPayload<S extends boolean | null | undefined | ChiTietHoaDonDefaultArgs> = $Result.GetResult<Prisma.$ChiTietHoaDonPayload, S>

  type ChiTietHoaDonCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ChiTietHoaDonFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChiTietHoaDonCountAggregateInputType | true
    }

  export interface ChiTietHoaDonDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ChiTietHoaDon'], meta: { name: 'ChiTietHoaDon' } }
    /**
     * Find zero or one ChiTietHoaDon that matches the filter.
     * @param {ChiTietHoaDonFindUniqueArgs} args - Arguments to find a ChiTietHoaDon
     * @example
     * // Get one ChiTietHoaDon
     * const chiTietHoaDon = await prisma.chiTietHoaDon.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ChiTietHoaDonFindUniqueArgs>(args: SelectSubset<T, ChiTietHoaDonFindUniqueArgs<ExtArgs>>): Prisma__ChiTietHoaDonClient<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ChiTietHoaDon that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ChiTietHoaDonFindUniqueOrThrowArgs} args - Arguments to find a ChiTietHoaDon
     * @example
     * // Get one ChiTietHoaDon
     * const chiTietHoaDon = await prisma.chiTietHoaDon.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ChiTietHoaDonFindUniqueOrThrowArgs>(args: SelectSubset<T, ChiTietHoaDonFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ChiTietHoaDonClient<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChiTietHoaDon that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietHoaDonFindFirstArgs} args - Arguments to find a ChiTietHoaDon
     * @example
     * // Get one ChiTietHoaDon
     * const chiTietHoaDon = await prisma.chiTietHoaDon.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ChiTietHoaDonFindFirstArgs>(args?: SelectSubset<T, ChiTietHoaDonFindFirstArgs<ExtArgs>>): Prisma__ChiTietHoaDonClient<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChiTietHoaDon that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietHoaDonFindFirstOrThrowArgs} args - Arguments to find a ChiTietHoaDon
     * @example
     * // Get one ChiTietHoaDon
     * const chiTietHoaDon = await prisma.chiTietHoaDon.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ChiTietHoaDonFindFirstOrThrowArgs>(args?: SelectSubset<T, ChiTietHoaDonFindFirstOrThrowArgs<ExtArgs>>): Prisma__ChiTietHoaDonClient<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChiTietHoaDons that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietHoaDonFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ChiTietHoaDons
     * const chiTietHoaDons = await prisma.chiTietHoaDon.findMany()
     * 
     * // Get first 10 ChiTietHoaDons
     * const chiTietHoaDons = await prisma.chiTietHoaDon.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chiTietHoaDonWithIdOnly = await prisma.chiTietHoaDon.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ChiTietHoaDonFindManyArgs>(args?: SelectSubset<T, ChiTietHoaDonFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ChiTietHoaDon.
     * @param {ChiTietHoaDonCreateArgs} args - Arguments to create a ChiTietHoaDon.
     * @example
     * // Create one ChiTietHoaDon
     * const ChiTietHoaDon = await prisma.chiTietHoaDon.create({
     *   data: {
     *     // ... data to create a ChiTietHoaDon
     *   }
     * })
     * 
     */
    create<T extends ChiTietHoaDonCreateArgs>(args: SelectSubset<T, ChiTietHoaDonCreateArgs<ExtArgs>>): Prisma__ChiTietHoaDonClient<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ChiTietHoaDons.
     * @param {ChiTietHoaDonCreateManyArgs} args - Arguments to create many ChiTietHoaDons.
     * @example
     * // Create many ChiTietHoaDons
     * const chiTietHoaDon = await prisma.chiTietHoaDon.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ChiTietHoaDonCreateManyArgs>(args?: SelectSubset<T, ChiTietHoaDonCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ChiTietHoaDon.
     * @param {ChiTietHoaDonDeleteArgs} args - Arguments to delete one ChiTietHoaDon.
     * @example
     * // Delete one ChiTietHoaDon
     * const ChiTietHoaDon = await prisma.chiTietHoaDon.delete({
     *   where: {
     *     // ... filter to delete one ChiTietHoaDon
     *   }
     * })
     * 
     */
    delete<T extends ChiTietHoaDonDeleteArgs>(args: SelectSubset<T, ChiTietHoaDonDeleteArgs<ExtArgs>>): Prisma__ChiTietHoaDonClient<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ChiTietHoaDon.
     * @param {ChiTietHoaDonUpdateArgs} args - Arguments to update one ChiTietHoaDon.
     * @example
     * // Update one ChiTietHoaDon
     * const chiTietHoaDon = await prisma.chiTietHoaDon.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ChiTietHoaDonUpdateArgs>(args: SelectSubset<T, ChiTietHoaDonUpdateArgs<ExtArgs>>): Prisma__ChiTietHoaDonClient<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ChiTietHoaDons.
     * @param {ChiTietHoaDonDeleteManyArgs} args - Arguments to filter ChiTietHoaDons to delete.
     * @example
     * // Delete a few ChiTietHoaDons
     * const { count } = await prisma.chiTietHoaDon.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ChiTietHoaDonDeleteManyArgs>(args?: SelectSubset<T, ChiTietHoaDonDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChiTietHoaDons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietHoaDonUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ChiTietHoaDons
     * const chiTietHoaDon = await prisma.chiTietHoaDon.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ChiTietHoaDonUpdateManyArgs>(args: SelectSubset<T, ChiTietHoaDonUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ChiTietHoaDon.
     * @param {ChiTietHoaDonUpsertArgs} args - Arguments to update or create a ChiTietHoaDon.
     * @example
     * // Update or create a ChiTietHoaDon
     * const chiTietHoaDon = await prisma.chiTietHoaDon.upsert({
     *   create: {
     *     // ... data to create a ChiTietHoaDon
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ChiTietHoaDon we want to update
     *   }
     * })
     */
    upsert<T extends ChiTietHoaDonUpsertArgs>(args: SelectSubset<T, ChiTietHoaDonUpsertArgs<ExtArgs>>): Prisma__ChiTietHoaDonClient<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChiTietHoaDons that matches the filter.
     * @param {ChiTietHoaDonFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const chiTietHoaDon = await prisma.chiTietHoaDon.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: ChiTietHoaDonFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a ChiTietHoaDon.
     * @param {ChiTietHoaDonAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const chiTietHoaDon = await prisma.chiTietHoaDon.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: ChiTietHoaDonAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of ChiTietHoaDons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietHoaDonCountArgs} args - Arguments to filter ChiTietHoaDons to count.
     * @example
     * // Count the number of ChiTietHoaDons
     * const count = await prisma.chiTietHoaDon.count({
     *   where: {
     *     // ... the filter for the ChiTietHoaDons we want to count
     *   }
     * })
    **/
    count<T extends ChiTietHoaDonCountArgs>(
      args?: Subset<T, ChiTietHoaDonCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChiTietHoaDonCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ChiTietHoaDon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietHoaDonAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChiTietHoaDonAggregateArgs>(args: Subset<T, ChiTietHoaDonAggregateArgs>): Prisma.PrismaPromise<GetChiTietHoaDonAggregateType<T>>

    /**
     * Group by ChiTietHoaDon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietHoaDonGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ChiTietHoaDonGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ChiTietHoaDonGroupByArgs['orderBy'] }
        : { orderBy?: ChiTietHoaDonGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ChiTietHoaDonGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChiTietHoaDonGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ChiTietHoaDon model
   */
  readonly fields: ChiTietHoaDonFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ChiTietHoaDon.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ChiTietHoaDonClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    hoa_don_ban<T extends HoaDonBanDefaultArgs<ExtArgs> = {}>(args?: Subset<T, HoaDonBanDefaultArgs<ExtArgs>>): Prisma__HoaDonBanClient<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    san_pham<T extends SanPhamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SanPhamDefaultArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ChiTietHoaDon model
   */
  interface ChiTietHoaDonFieldRefs {
    readonly id: FieldRef<"ChiTietHoaDon", 'String'>
    readonly id_hoa_don: FieldRef<"ChiTietHoaDon", 'String'>
    readonly id_san_pham: FieldRef<"ChiTietHoaDon", 'String'>
    readonly so_luong: FieldRef<"ChiTietHoaDon", 'Int'>
    readonly gia_ban_thuc_te: FieldRef<"ChiTietHoaDon", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * ChiTietHoaDon findUnique
   */
  export type ChiTietHoaDonFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietHoaDon to fetch.
     */
    where: ChiTietHoaDonWhereUniqueInput
  }

  /**
   * ChiTietHoaDon findUniqueOrThrow
   */
  export type ChiTietHoaDonFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietHoaDon to fetch.
     */
    where: ChiTietHoaDonWhereUniqueInput
  }

  /**
   * ChiTietHoaDon findFirst
   */
  export type ChiTietHoaDonFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietHoaDon to fetch.
     */
    where?: ChiTietHoaDonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChiTietHoaDons to fetch.
     */
    orderBy?: ChiTietHoaDonOrderByWithRelationInput | ChiTietHoaDonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChiTietHoaDons.
     */
    cursor?: ChiTietHoaDonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChiTietHoaDons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChiTietHoaDons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChiTietHoaDons.
     */
    distinct?: ChiTietHoaDonScalarFieldEnum | ChiTietHoaDonScalarFieldEnum[]
  }

  /**
   * ChiTietHoaDon findFirstOrThrow
   */
  export type ChiTietHoaDonFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietHoaDon to fetch.
     */
    where?: ChiTietHoaDonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChiTietHoaDons to fetch.
     */
    orderBy?: ChiTietHoaDonOrderByWithRelationInput | ChiTietHoaDonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChiTietHoaDons.
     */
    cursor?: ChiTietHoaDonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChiTietHoaDons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChiTietHoaDons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChiTietHoaDons.
     */
    distinct?: ChiTietHoaDonScalarFieldEnum | ChiTietHoaDonScalarFieldEnum[]
  }

  /**
   * ChiTietHoaDon findMany
   */
  export type ChiTietHoaDonFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietHoaDons to fetch.
     */
    where?: ChiTietHoaDonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChiTietHoaDons to fetch.
     */
    orderBy?: ChiTietHoaDonOrderByWithRelationInput | ChiTietHoaDonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ChiTietHoaDons.
     */
    cursor?: ChiTietHoaDonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChiTietHoaDons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChiTietHoaDons.
     */
    skip?: number
    distinct?: ChiTietHoaDonScalarFieldEnum | ChiTietHoaDonScalarFieldEnum[]
  }

  /**
   * ChiTietHoaDon create
   */
  export type ChiTietHoaDonCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    /**
     * The data needed to create a ChiTietHoaDon.
     */
    data: XOR<ChiTietHoaDonCreateInput, ChiTietHoaDonUncheckedCreateInput>
  }

  /**
   * ChiTietHoaDon createMany
   */
  export type ChiTietHoaDonCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ChiTietHoaDons.
     */
    data: ChiTietHoaDonCreateManyInput | ChiTietHoaDonCreateManyInput[]
  }

  /**
   * ChiTietHoaDon update
   */
  export type ChiTietHoaDonUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    /**
     * The data needed to update a ChiTietHoaDon.
     */
    data: XOR<ChiTietHoaDonUpdateInput, ChiTietHoaDonUncheckedUpdateInput>
    /**
     * Choose, which ChiTietHoaDon to update.
     */
    where: ChiTietHoaDonWhereUniqueInput
  }

  /**
   * ChiTietHoaDon updateMany
   */
  export type ChiTietHoaDonUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ChiTietHoaDons.
     */
    data: XOR<ChiTietHoaDonUpdateManyMutationInput, ChiTietHoaDonUncheckedUpdateManyInput>
    /**
     * Filter which ChiTietHoaDons to update
     */
    where?: ChiTietHoaDonWhereInput
    /**
     * Limit how many ChiTietHoaDons to update.
     */
    limit?: number
  }

  /**
   * ChiTietHoaDon upsert
   */
  export type ChiTietHoaDonUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    /**
     * The filter to search for the ChiTietHoaDon to update in case it exists.
     */
    where: ChiTietHoaDonWhereUniqueInput
    /**
     * In case the ChiTietHoaDon found by the `where` argument doesn't exist, create a new ChiTietHoaDon with this data.
     */
    create: XOR<ChiTietHoaDonCreateInput, ChiTietHoaDonUncheckedCreateInput>
    /**
     * In case the ChiTietHoaDon was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ChiTietHoaDonUpdateInput, ChiTietHoaDonUncheckedUpdateInput>
  }

  /**
   * ChiTietHoaDon delete
   */
  export type ChiTietHoaDonDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    /**
     * Filter which ChiTietHoaDon to delete.
     */
    where: ChiTietHoaDonWhereUniqueInput
  }

  /**
   * ChiTietHoaDon deleteMany
   */
  export type ChiTietHoaDonDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChiTietHoaDons to delete
     */
    where?: ChiTietHoaDonWhereInput
    /**
     * Limit how many ChiTietHoaDons to delete.
     */
    limit?: number
  }

  /**
   * ChiTietHoaDon findRaw
   */
  export type ChiTietHoaDonFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * ChiTietHoaDon aggregateRaw
   */
  export type ChiTietHoaDonAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * ChiTietHoaDon without action
   */
  export type ChiTietHoaDonDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
  }


  /**
   * Model ChiTietPhieuNhap
   */

  export type AggregateChiTietPhieuNhap = {
    _count: ChiTietPhieuNhapCountAggregateOutputType | null
    _avg: ChiTietPhieuNhapAvgAggregateOutputType | null
    _sum: ChiTietPhieuNhapSumAggregateOutputType | null
    _min: ChiTietPhieuNhapMinAggregateOutputType | null
    _max: ChiTietPhieuNhapMaxAggregateOutputType | null
  }

  export type ChiTietPhieuNhapAvgAggregateOutputType = {
    so_luong: number | null
    gia_nhap_thuc_te: number | null
  }

  export type ChiTietPhieuNhapSumAggregateOutputType = {
    so_luong: number | null
    gia_nhap_thuc_te: number | null
  }

  export type ChiTietPhieuNhapMinAggregateOutputType = {
    id: string | null
    id_phieu_nhap: string | null
    id_san_pham: string | null
    so_luong: number | null
    gia_nhap_thuc_te: number | null
  }

  export type ChiTietPhieuNhapMaxAggregateOutputType = {
    id: string | null
    id_phieu_nhap: string | null
    id_san_pham: string | null
    so_luong: number | null
    gia_nhap_thuc_te: number | null
  }

  export type ChiTietPhieuNhapCountAggregateOutputType = {
    id: number
    id_phieu_nhap: number
    id_san_pham: number
    so_luong: number
    gia_nhap_thuc_te: number
    _all: number
  }


  export type ChiTietPhieuNhapAvgAggregateInputType = {
    so_luong?: true
    gia_nhap_thuc_te?: true
  }

  export type ChiTietPhieuNhapSumAggregateInputType = {
    so_luong?: true
    gia_nhap_thuc_te?: true
  }

  export type ChiTietPhieuNhapMinAggregateInputType = {
    id?: true
    id_phieu_nhap?: true
    id_san_pham?: true
    so_luong?: true
    gia_nhap_thuc_te?: true
  }

  export type ChiTietPhieuNhapMaxAggregateInputType = {
    id?: true
    id_phieu_nhap?: true
    id_san_pham?: true
    so_luong?: true
    gia_nhap_thuc_te?: true
  }

  export type ChiTietPhieuNhapCountAggregateInputType = {
    id?: true
    id_phieu_nhap?: true
    id_san_pham?: true
    so_luong?: true
    gia_nhap_thuc_te?: true
    _all?: true
  }

  export type ChiTietPhieuNhapAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChiTietPhieuNhap to aggregate.
     */
    where?: ChiTietPhieuNhapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChiTietPhieuNhaps to fetch.
     */
    orderBy?: ChiTietPhieuNhapOrderByWithRelationInput | ChiTietPhieuNhapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ChiTietPhieuNhapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChiTietPhieuNhaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChiTietPhieuNhaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ChiTietPhieuNhaps
    **/
    _count?: true | ChiTietPhieuNhapCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChiTietPhieuNhapAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChiTietPhieuNhapSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChiTietPhieuNhapMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChiTietPhieuNhapMaxAggregateInputType
  }

  export type GetChiTietPhieuNhapAggregateType<T extends ChiTietPhieuNhapAggregateArgs> = {
        [P in keyof T & keyof AggregateChiTietPhieuNhap]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChiTietPhieuNhap[P]>
      : GetScalarType<T[P], AggregateChiTietPhieuNhap[P]>
  }




  export type ChiTietPhieuNhapGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChiTietPhieuNhapWhereInput
    orderBy?: ChiTietPhieuNhapOrderByWithAggregationInput | ChiTietPhieuNhapOrderByWithAggregationInput[]
    by: ChiTietPhieuNhapScalarFieldEnum[] | ChiTietPhieuNhapScalarFieldEnum
    having?: ChiTietPhieuNhapScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChiTietPhieuNhapCountAggregateInputType | true
    _avg?: ChiTietPhieuNhapAvgAggregateInputType
    _sum?: ChiTietPhieuNhapSumAggregateInputType
    _min?: ChiTietPhieuNhapMinAggregateInputType
    _max?: ChiTietPhieuNhapMaxAggregateInputType
  }

  export type ChiTietPhieuNhapGroupByOutputType = {
    id: string
    id_phieu_nhap: string
    id_san_pham: string
    so_luong: number
    gia_nhap_thuc_te: number
    _count: ChiTietPhieuNhapCountAggregateOutputType | null
    _avg: ChiTietPhieuNhapAvgAggregateOutputType | null
    _sum: ChiTietPhieuNhapSumAggregateOutputType | null
    _min: ChiTietPhieuNhapMinAggregateOutputType | null
    _max: ChiTietPhieuNhapMaxAggregateOutputType | null
  }

  type GetChiTietPhieuNhapGroupByPayload<T extends ChiTietPhieuNhapGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChiTietPhieuNhapGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChiTietPhieuNhapGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChiTietPhieuNhapGroupByOutputType[P]>
            : GetScalarType<T[P], ChiTietPhieuNhapGroupByOutputType[P]>
        }
      >
    >


  export type ChiTietPhieuNhapSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_phieu_nhap?: boolean
    id_san_pham?: boolean
    so_luong?: boolean
    gia_nhap_thuc_te?: boolean
    phieu_nhap_kho?: boolean | PhieuNhapKhoDefaultArgs<ExtArgs>
    san_pham?: boolean | SanPhamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chiTietPhieuNhap"]>



  export type ChiTietPhieuNhapSelectScalar = {
    id?: boolean
    id_phieu_nhap?: boolean
    id_san_pham?: boolean
    so_luong?: boolean
    gia_nhap_thuc_te?: boolean
  }

  export type ChiTietPhieuNhapOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "id_phieu_nhap" | "id_san_pham" | "so_luong" | "gia_nhap_thuc_te", ExtArgs["result"]["chiTietPhieuNhap"]>
  export type ChiTietPhieuNhapInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    phieu_nhap_kho?: boolean | PhieuNhapKhoDefaultArgs<ExtArgs>
    san_pham?: boolean | SanPhamDefaultArgs<ExtArgs>
  }

  export type $ChiTietPhieuNhapPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ChiTietPhieuNhap"
    objects: {
      phieu_nhap_kho: Prisma.$PhieuNhapKhoPayload<ExtArgs>
      san_pham: Prisma.$SanPhamPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      id_phieu_nhap: string
      id_san_pham: string
      so_luong: number
      gia_nhap_thuc_te: number
    }, ExtArgs["result"]["chiTietPhieuNhap"]>
    composites: {}
  }

  type ChiTietPhieuNhapGetPayload<S extends boolean | null | undefined | ChiTietPhieuNhapDefaultArgs> = $Result.GetResult<Prisma.$ChiTietPhieuNhapPayload, S>

  type ChiTietPhieuNhapCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ChiTietPhieuNhapFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChiTietPhieuNhapCountAggregateInputType | true
    }

  export interface ChiTietPhieuNhapDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ChiTietPhieuNhap'], meta: { name: 'ChiTietPhieuNhap' } }
    /**
     * Find zero or one ChiTietPhieuNhap that matches the filter.
     * @param {ChiTietPhieuNhapFindUniqueArgs} args - Arguments to find a ChiTietPhieuNhap
     * @example
     * // Get one ChiTietPhieuNhap
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ChiTietPhieuNhapFindUniqueArgs>(args: SelectSubset<T, ChiTietPhieuNhapFindUniqueArgs<ExtArgs>>): Prisma__ChiTietPhieuNhapClient<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ChiTietPhieuNhap that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ChiTietPhieuNhapFindUniqueOrThrowArgs} args - Arguments to find a ChiTietPhieuNhap
     * @example
     * // Get one ChiTietPhieuNhap
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ChiTietPhieuNhapFindUniqueOrThrowArgs>(args: SelectSubset<T, ChiTietPhieuNhapFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ChiTietPhieuNhapClient<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChiTietPhieuNhap that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietPhieuNhapFindFirstArgs} args - Arguments to find a ChiTietPhieuNhap
     * @example
     * // Get one ChiTietPhieuNhap
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ChiTietPhieuNhapFindFirstArgs>(args?: SelectSubset<T, ChiTietPhieuNhapFindFirstArgs<ExtArgs>>): Prisma__ChiTietPhieuNhapClient<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChiTietPhieuNhap that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietPhieuNhapFindFirstOrThrowArgs} args - Arguments to find a ChiTietPhieuNhap
     * @example
     * // Get one ChiTietPhieuNhap
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ChiTietPhieuNhapFindFirstOrThrowArgs>(args?: SelectSubset<T, ChiTietPhieuNhapFindFirstOrThrowArgs<ExtArgs>>): Prisma__ChiTietPhieuNhapClient<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChiTietPhieuNhaps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietPhieuNhapFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ChiTietPhieuNhaps
     * const chiTietPhieuNhaps = await prisma.chiTietPhieuNhap.findMany()
     * 
     * // Get first 10 ChiTietPhieuNhaps
     * const chiTietPhieuNhaps = await prisma.chiTietPhieuNhap.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chiTietPhieuNhapWithIdOnly = await prisma.chiTietPhieuNhap.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ChiTietPhieuNhapFindManyArgs>(args?: SelectSubset<T, ChiTietPhieuNhapFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ChiTietPhieuNhap.
     * @param {ChiTietPhieuNhapCreateArgs} args - Arguments to create a ChiTietPhieuNhap.
     * @example
     * // Create one ChiTietPhieuNhap
     * const ChiTietPhieuNhap = await prisma.chiTietPhieuNhap.create({
     *   data: {
     *     // ... data to create a ChiTietPhieuNhap
     *   }
     * })
     * 
     */
    create<T extends ChiTietPhieuNhapCreateArgs>(args: SelectSubset<T, ChiTietPhieuNhapCreateArgs<ExtArgs>>): Prisma__ChiTietPhieuNhapClient<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ChiTietPhieuNhaps.
     * @param {ChiTietPhieuNhapCreateManyArgs} args - Arguments to create many ChiTietPhieuNhaps.
     * @example
     * // Create many ChiTietPhieuNhaps
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ChiTietPhieuNhapCreateManyArgs>(args?: SelectSubset<T, ChiTietPhieuNhapCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ChiTietPhieuNhap.
     * @param {ChiTietPhieuNhapDeleteArgs} args - Arguments to delete one ChiTietPhieuNhap.
     * @example
     * // Delete one ChiTietPhieuNhap
     * const ChiTietPhieuNhap = await prisma.chiTietPhieuNhap.delete({
     *   where: {
     *     // ... filter to delete one ChiTietPhieuNhap
     *   }
     * })
     * 
     */
    delete<T extends ChiTietPhieuNhapDeleteArgs>(args: SelectSubset<T, ChiTietPhieuNhapDeleteArgs<ExtArgs>>): Prisma__ChiTietPhieuNhapClient<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ChiTietPhieuNhap.
     * @param {ChiTietPhieuNhapUpdateArgs} args - Arguments to update one ChiTietPhieuNhap.
     * @example
     * // Update one ChiTietPhieuNhap
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ChiTietPhieuNhapUpdateArgs>(args: SelectSubset<T, ChiTietPhieuNhapUpdateArgs<ExtArgs>>): Prisma__ChiTietPhieuNhapClient<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ChiTietPhieuNhaps.
     * @param {ChiTietPhieuNhapDeleteManyArgs} args - Arguments to filter ChiTietPhieuNhaps to delete.
     * @example
     * // Delete a few ChiTietPhieuNhaps
     * const { count } = await prisma.chiTietPhieuNhap.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ChiTietPhieuNhapDeleteManyArgs>(args?: SelectSubset<T, ChiTietPhieuNhapDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChiTietPhieuNhaps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietPhieuNhapUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ChiTietPhieuNhaps
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ChiTietPhieuNhapUpdateManyArgs>(args: SelectSubset<T, ChiTietPhieuNhapUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ChiTietPhieuNhap.
     * @param {ChiTietPhieuNhapUpsertArgs} args - Arguments to update or create a ChiTietPhieuNhap.
     * @example
     * // Update or create a ChiTietPhieuNhap
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.upsert({
     *   create: {
     *     // ... data to create a ChiTietPhieuNhap
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ChiTietPhieuNhap we want to update
     *   }
     * })
     */
    upsert<T extends ChiTietPhieuNhapUpsertArgs>(args: SelectSubset<T, ChiTietPhieuNhapUpsertArgs<ExtArgs>>): Prisma__ChiTietPhieuNhapClient<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChiTietPhieuNhaps that matches the filter.
     * @param {ChiTietPhieuNhapFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: ChiTietPhieuNhapFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a ChiTietPhieuNhap.
     * @param {ChiTietPhieuNhapAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const chiTietPhieuNhap = await prisma.chiTietPhieuNhap.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: ChiTietPhieuNhapAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of ChiTietPhieuNhaps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietPhieuNhapCountArgs} args - Arguments to filter ChiTietPhieuNhaps to count.
     * @example
     * // Count the number of ChiTietPhieuNhaps
     * const count = await prisma.chiTietPhieuNhap.count({
     *   where: {
     *     // ... the filter for the ChiTietPhieuNhaps we want to count
     *   }
     * })
    **/
    count<T extends ChiTietPhieuNhapCountArgs>(
      args?: Subset<T, ChiTietPhieuNhapCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChiTietPhieuNhapCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ChiTietPhieuNhap.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietPhieuNhapAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChiTietPhieuNhapAggregateArgs>(args: Subset<T, ChiTietPhieuNhapAggregateArgs>): Prisma.PrismaPromise<GetChiTietPhieuNhapAggregateType<T>>

    /**
     * Group by ChiTietPhieuNhap.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChiTietPhieuNhapGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ChiTietPhieuNhapGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ChiTietPhieuNhapGroupByArgs['orderBy'] }
        : { orderBy?: ChiTietPhieuNhapGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ChiTietPhieuNhapGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChiTietPhieuNhapGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ChiTietPhieuNhap model
   */
  readonly fields: ChiTietPhieuNhapFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ChiTietPhieuNhap.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ChiTietPhieuNhapClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    phieu_nhap_kho<T extends PhieuNhapKhoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PhieuNhapKhoDefaultArgs<ExtArgs>>): Prisma__PhieuNhapKhoClient<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    san_pham<T extends SanPhamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SanPhamDefaultArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ChiTietPhieuNhap model
   */
  interface ChiTietPhieuNhapFieldRefs {
    readonly id: FieldRef<"ChiTietPhieuNhap", 'String'>
    readonly id_phieu_nhap: FieldRef<"ChiTietPhieuNhap", 'String'>
    readonly id_san_pham: FieldRef<"ChiTietPhieuNhap", 'String'>
    readonly so_luong: FieldRef<"ChiTietPhieuNhap", 'Int'>
    readonly gia_nhap_thuc_te: FieldRef<"ChiTietPhieuNhap", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * ChiTietPhieuNhap findUnique
   */
  export type ChiTietPhieuNhapFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietPhieuNhap to fetch.
     */
    where: ChiTietPhieuNhapWhereUniqueInput
  }

  /**
   * ChiTietPhieuNhap findUniqueOrThrow
   */
  export type ChiTietPhieuNhapFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietPhieuNhap to fetch.
     */
    where: ChiTietPhieuNhapWhereUniqueInput
  }

  /**
   * ChiTietPhieuNhap findFirst
   */
  export type ChiTietPhieuNhapFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietPhieuNhap to fetch.
     */
    where?: ChiTietPhieuNhapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChiTietPhieuNhaps to fetch.
     */
    orderBy?: ChiTietPhieuNhapOrderByWithRelationInput | ChiTietPhieuNhapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChiTietPhieuNhaps.
     */
    cursor?: ChiTietPhieuNhapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChiTietPhieuNhaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChiTietPhieuNhaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChiTietPhieuNhaps.
     */
    distinct?: ChiTietPhieuNhapScalarFieldEnum | ChiTietPhieuNhapScalarFieldEnum[]
  }

  /**
   * ChiTietPhieuNhap findFirstOrThrow
   */
  export type ChiTietPhieuNhapFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietPhieuNhap to fetch.
     */
    where?: ChiTietPhieuNhapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChiTietPhieuNhaps to fetch.
     */
    orderBy?: ChiTietPhieuNhapOrderByWithRelationInput | ChiTietPhieuNhapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChiTietPhieuNhaps.
     */
    cursor?: ChiTietPhieuNhapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChiTietPhieuNhaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChiTietPhieuNhaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChiTietPhieuNhaps.
     */
    distinct?: ChiTietPhieuNhapScalarFieldEnum | ChiTietPhieuNhapScalarFieldEnum[]
  }

  /**
   * ChiTietPhieuNhap findMany
   */
  export type ChiTietPhieuNhapFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    /**
     * Filter, which ChiTietPhieuNhaps to fetch.
     */
    where?: ChiTietPhieuNhapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChiTietPhieuNhaps to fetch.
     */
    orderBy?: ChiTietPhieuNhapOrderByWithRelationInput | ChiTietPhieuNhapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ChiTietPhieuNhaps.
     */
    cursor?: ChiTietPhieuNhapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChiTietPhieuNhaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChiTietPhieuNhaps.
     */
    skip?: number
    distinct?: ChiTietPhieuNhapScalarFieldEnum | ChiTietPhieuNhapScalarFieldEnum[]
  }

  /**
   * ChiTietPhieuNhap create
   */
  export type ChiTietPhieuNhapCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    /**
     * The data needed to create a ChiTietPhieuNhap.
     */
    data: XOR<ChiTietPhieuNhapCreateInput, ChiTietPhieuNhapUncheckedCreateInput>
  }

  /**
   * ChiTietPhieuNhap createMany
   */
  export type ChiTietPhieuNhapCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ChiTietPhieuNhaps.
     */
    data: ChiTietPhieuNhapCreateManyInput | ChiTietPhieuNhapCreateManyInput[]
  }

  /**
   * ChiTietPhieuNhap update
   */
  export type ChiTietPhieuNhapUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    /**
     * The data needed to update a ChiTietPhieuNhap.
     */
    data: XOR<ChiTietPhieuNhapUpdateInput, ChiTietPhieuNhapUncheckedUpdateInput>
    /**
     * Choose, which ChiTietPhieuNhap to update.
     */
    where: ChiTietPhieuNhapWhereUniqueInput
  }

  /**
   * ChiTietPhieuNhap updateMany
   */
  export type ChiTietPhieuNhapUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ChiTietPhieuNhaps.
     */
    data: XOR<ChiTietPhieuNhapUpdateManyMutationInput, ChiTietPhieuNhapUncheckedUpdateManyInput>
    /**
     * Filter which ChiTietPhieuNhaps to update
     */
    where?: ChiTietPhieuNhapWhereInput
    /**
     * Limit how many ChiTietPhieuNhaps to update.
     */
    limit?: number
  }

  /**
   * ChiTietPhieuNhap upsert
   */
  export type ChiTietPhieuNhapUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    /**
     * The filter to search for the ChiTietPhieuNhap to update in case it exists.
     */
    where: ChiTietPhieuNhapWhereUniqueInput
    /**
     * In case the ChiTietPhieuNhap found by the `where` argument doesn't exist, create a new ChiTietPhieuNhap with this data.
     */
    create: XOR<ChiTietPhieuNhapCreateInput, ChiTietPhieuNhapUncheckedCreateInput>
    /**
     * In case the ChiTietPhieuNhap was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ChiTietPhieuNhapUpdateInput, ChiTietPhieuNhapUncheckedUpdateInput>
  }

  /**
   * ChiTietPhieuNhap delete
   */
  export type ChiTietPhieuNhapDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    /**
     * Filter which ChiTietPhieuNhap to delete.
     */
    where: ChiTietPhieuNhapWhereUniqueInput
  }

  /**
   * ChiTietPhieuNhap deleteMany
   */
  export type ChiTietPhieuNhapDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChiTietPhieuNhaps to delete
     */
    where?: ChiTietPhieuNhapWhereInput
    /**
     * Limit how many ChiTietPhieuNhaps to delete.
     */
    limit?: number
  }

  /**
   * ChiTietPhieuNhap findRaw
   */
  export type ChiTietPhieuNhapFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * ChiTietPhieuNhap aggregateRaw
   */
  export type ChiTietPhieuNhapAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * ChiTietPhieuNhap without action
   */
  export type ChiTietPhieuNhapDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
  }


  /**
   * Model DanhMuc
   */

  export type AggregateDanhMuc = {
    _count: DanhMucCountAggregateOutputType | null
    _min: DanhMucMinAggregateOutputType | null
    _max: DanhMucMaxAggregateOutputType | null
  }

  export type DanhMucMinAggregateOutputType = {
    id: string | null
    ten_danh_muc: string | null
    mo_ta: string | null
  }

  export type DanhMucMaxAggregateOutputType = {
    id: string | null
    ten_danh_muc: string | null
    mo_ta: string | null
  }

  export type DanhMucCountAggregateOutputType = {
    id: number
    ten_danh_muc: number
    mo_ta: number
    _all: number
  }


  export type DanhMucMinAggregateInputType = {
    id?: true
    ten_danh_muc?: true
    mo_ta?: true
  }

  export type DanhMucMaxAggregateInputType = {
    id?: true
    ten_danh_muc?: true
    mo_ta?: true
  }

  export type DanhMucCountAggregateInputType = {
    id?: true
    ten_danh_muc?: true
    mo_ta?: true
    _all?: true
  }

  export type DanhMucAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DanhMuc to aggregate.
     */
    where?: DanhMucWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DanhMucs to fetch.
     */
    orderBy?: DanhMucOrderByWithRelationInput | DanhMucOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DanhMucWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DanhMucs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DanhMucs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DanhMucs
    **/
    _count?: true | DanhMucCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DanhMucMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DanhMucMaxAggregateInputType
  }

  export type GetDanhMucAggregateType<T extends DanhMucAggregateArgs> = {
        [P in keyof T & keyof AggregateDanhMuc]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDanhMuc[P]>
      : GetScalarType<T[P], AggregateDanhMuc[P]>
  }




  export type DanhMucGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DanhMucWhereInput
    orderBy?: DanhMucOrderByWithAggregationInput | DanhMucOrderByWithAggregationInput[]
    by: DanhMucScalarFieldEnum[] | DanhMucScalarFieldEnum
    having?: DanhMucScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DanhMucCountAggregateInputType | true
    _min?: DanhMucMinAggregateInputType
    _max?: DanhMucMaxAggregateInputType
  }

  export type DanhMucGroupByOutputType = {
    id: string
    ten_danh_muc: string
    mo_ta: string | null
    _count: DanhMucCountAggregateOutputType | null
    _min: DanhMucMinAggregateOutputType | null
    _max: DanhMucMaxAggregateOutputType | null
  }

  type GetDanhMucGroupByPayload<T extends DanhMucGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DanhMucGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DanhMucGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DanhMucGroupByOutputType[P]>
            : GetScalarType<T[P], DanhMucGroupByOutputType[P]>
        }
      >
    >


  export type DanhMucSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ten_danh_muc?: boolean
    mo_ta?: boolean
    san_phams?: boolean | DanhMuc$san_phamsArgs<ExtArgs>
    _count?: boolean | DanhMucCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["danhMuc"]>



  export type DanhMucSelectScalar = {
    id?: boolean
    ten_danh_muc?: boolean
    mo_ta?: boolean
  }

  export type DanhMucOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "ten_danh_muc" | "mo_ta", ExtArgs["result"]["danhMuc"]>
  export type DanhMucInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    san_phams?: boolean | DanhMuc$san_phamsArgs<ExtArgs>
    _count?: boolean | DanhMucCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $DanhMucPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DanhMuc"
    objects: {
      san_phams: Prisma.$SanPhamPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ten_danh_muc: string
      mo_ta: string | null
    }, ExtArgs["result"]["danhMuc"]>
    composites: {}
  }

  type DanhMucGetPayload<S extends boolean | null | undefined | DanhMucDefaultArgs> = $Result.GetResult<Prisma.$DanhMucPayload, S>

  type DanhMucCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DanhMucFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DanhMucCountAggregateInputType | true
    }

  export interface DanhMucDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DanhMuc'], meta: { name: 'DanhMuc' } }
    /**
     * Find zero or one DanhMuc that matches the filter.
     * @param {DanhMucFindUniqueArgs} args - Arguments to find a DanhMuc
     * @example
     * // Get one DanhMuc
     * const danhMuc = await prisma.danhMuc.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DanhMucFindUniqueArgs>(args: SelectSubset<T, DanhMucFindUniqueArgs<ExtArgs>>): Prisma__DanhMucClient<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DanhMuc that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DanhMucFindUniqueOrThrowArgs} args - Arguments to find a DanhMuc
     * @example
     * // Get one DanhMuc
     * const danhMuc = await prisma.danhMuc.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DanhMucFindUniqueOrThrowArgs>(args: SelectSubset<T, DanhMucFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DanhMucClient<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DanhMuc that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DanhMucFindFirstArgs} args - Arguments to find a DanhMuc
     * @example
     * // Get one DanhMuc
     * const danhMuc = await prisma.danhMuc.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DanhMucFindFirstArgs>(args?: SelectSubset<T, DanhMucFindFirstArgs<ExtArgs>>): Prisma__DanhMucClient<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DanhMuc that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DanhMucFindFirstOrThrowArgs} args - Arguments to find a DanhMuc
     * @example
     * // Get one DanhMuc
     * const danhMuc = await prisma.danhMuc.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DanhMucFindFirstOrThrowArgs>(args?: SelectSubset<T, DanhMucFindFirstOrThrowArgs<ExtArgs>>): Prisma__DanhMucClient<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DanhMucs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DanhMucFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DanhMucs
     * const danhMucs = await prisma.danhMuc.findMany()
     * 
     * // Get first 10 DanhMucs
     * const danhMucs = await prisma.danhMuc.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const danhMucWithIdOnly = await prisma.danhMuc.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DanhMucFindManyArgs>(args?: SelectSubset<T, DanhMucFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DanhMuc.
     * @param {DanhMucCreateArgs} args - Arguments to create a DanhMuc.
     * @example
     * // Create one DanhMuc
     * const DanhMuc = await prisma.danhMuc.create({
     *   data: {
     *     // ... data to create a DanhMuc
     *   }
     * })
     * 
     */
    create<T extends DanhMucCreateArgs>(args: SelectSubset<T, DanhMucCreateArgs<ExtArgs>>): Prisma__DanhMucClient<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DanhMucs.
     * @param {DanhMucCreateManyArgs} args - Arguments to create many DanhMucs.
     * @example
     * // Create many DanhMucs
     * const danhMuc = await prisma.danhMuc.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DanhMucCreateManyArgs>(args?: SelectSubset<T, DanhMucCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a DanhMuc.
     * @param {DanhMucDeleteArgs} args - Arguments to delete one DanhMuc.
     * @example
     * // Delete one DanhMuc
     * const DanhMuc = await prisma.danhMuc.delete({
     *   where: {
     *     // ... filter to delete one DanhMuc
     *   }
     * })
     * 
     */
    delete<T extends DanhMucDeleteArgs>(args: SelectSubset<T, DanhMucDeleteArgs<ExtArgs>>): Prisma__DanhMucClient<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DanhMuc.
     * @param {DanhMucUpdateArgs} args - Arguments to update one DanhMuc.
     * @example
     * // Update one DanhMuc
     * const danhMuc = await prisma.danhMuc.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DanhMucUpdateArgs>(args: SelectSubset<T, DanhMucUpdateArgs<ExtArgs>>): Prisma__DanhMucClient<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DanhMucs.
     * @param {DanhMucDeleteManyArgs} args - Arguments to filter DanhMucs to delete.
     * @example
     * // Delete a few DanhMucs
     * const { count } = await prisma.danhMuc.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DanhMucDeleteManyArgs>(args?: SelectSubset<T, DanhMucDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DanhMucs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DanhMucUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DanhMucs
     * const danhMuc = await prisma.danhMuc.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DanhMucUpdateManyArgs>(args: SelectSubset<T, DanhMucUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one DanhMuc.
     * @param {DanhMucUpsertArgs} args - Arguments to update or create a DanhMuc.
     * @example
     * // Update or create a DanhMuc
     * const danhMuc = await prisma.danhMuc.upsert({
     *   create: {
     *     // ... data to create a DanhMuc
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DanhMuc we want to update
     *   }
     * })
     */
    upsert<T extends DanhMucUpsertArgs>(args: SelectSubset<T, DanhMucUpsertArgs<ExtArgs>>): Prisma__DanhMucClient<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DanhMucs that matches the filter.
     * @param {DanhMucFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const danhMuc = await prisma.danhMuc.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: DanhMucFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a DanhMuc.
     * @param {DanhMucAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const danhMuc = await prisma.danhMuc.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: DanhMucAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of DanhMucs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DanhMucCountArgs} args - Arguments to filter DanhMucs to count.
     * @example
     * // Count the number of DanhMucs
     * const count = await prisma.danhMuc.count({
     *   where: {
     *     // ... the filter for the DanhMucs we want to count
     *   }
     * })
    **/
    count<T extends DanhMucCountArgs>(
      args?: Subset<T, DanhMucCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DanhMucCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DanhMuc.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DanhMucAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DanhMucAggregateArgs>(args: Subset<T, DanhMucAggregateArgs>): Prisma.PrismaPromise<GetDanhMucAggregateType<T>>

    /**
     * Group by DanhMuc.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DanhMucGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DanhMucGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DanhMucGroupByArgs['orderBy'] }
        : { orderBy?: DanhMucGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DanhMucGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDanhMucGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DanhMuc model
   */
  readonly fields: DanhMucFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DanhMuc.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DanhMucClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    san_phams<T extends DanhMuc$san_phamsArgs<ExtArgs> = {}>(args?: Subset<T, DanhMuc$san_phamsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DanhMuc model
   */
  interface DanhMucFieldRefs {
    readonly id: FieldRef<"DanhMuc", 'String'>
    readonly ten_danh_muc: FieldRef<"DanhMuc", 'String'>
    readonly mo_ta: FieldRef<"DanhMuc", 'String'>
  }
    

  // Custom InputTypes
  /**
   * DanhMuc findUnique
   */
  export type DanhMucFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
    /**
     * Filter, which DanhMuc to fetch.
     */
    where: DanhMucWhereUniqueInput
  }

  /**
   * DanhMuc findUniqueOrThrow
   */
  export type DanhMucFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
    /**
     * Filter, which DanhMuc to fetch.
     */
    where: DanhMucWhereUniqueInput
  }

  /**
   * DanhMuc findFirst
   */
  export type DanhMucFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
    /**
     * Filter, which DanhMuc to fetch.
     */
    where?: DanhMucWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DanhMucs to fetch.
     */
    orderBy?: DanhMucOrderByWithRelationInput | DanhMucOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DanhMucs.
     */
    cursor?: DanhMucWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DanhMucs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DanhMucs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DanhMucs.
     */
    distinct?: DanhMucScalarFieldEnum | DanhMucScalarFieldEnum[]
  }

  /**
   * DanhMuc findFirstOrThrow
   */
  export type DanhMucFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
    /**
     * Filter, which DanhMuc to fetch.
     */
    where?: DanhMucWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DanhMucs to fetch.
     */
    orderBy?: DanhMucOrderByWithRelationInput | DanhMucOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DanhMucs.
     */
    cursor?: DanhMucWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DanhMucs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DanhMucs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DanhMucs.
     */
    distinct?: DanhMucScalarFieldEnum | DanhMucScalarFieldEnum[]
  }

  /**
   * DanhMuc findMany
   */
  export type DanhMucFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
    /**
     * Filter, which DanhMucs to fetch.
     */
    where?: DanhMucWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DanhMucs to fetch.
     */
    orderBy?: DanhMucOrderByWithRelationInput | DanhMucOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DanhMucs.
     */
    cursor?: DanhMucWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DanhMucs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DanhMucs.
     */
    skip?: number
    distinct?: DanhMucScalarFieldEnum | DanhMucScalarFieldEnum[]
  }

  /**
   * DanhMuc create
   */
  export type DanhMucCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
    /**
     * The data needed to create a DanhMuc.
     */
    data: XOR<DanhMucCreateInput, DanhMucUncheckedCreateInput>
  }

  /**
   * DanhMuc createMany
   */
  export type DanhMucCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DanhMucs.
     */
    data: DanhMucCreateManyInput | DanhMucCreateManyInput[]
  }

  /**
   * DanhMuc update
   */
  export type DanhMucUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
    /**
     * The data needed to update a DanhMuc.
     */
    data: XOR<DanhMucUpdateInput, DanhMucUncheckedUpdateInput>
    /**
     * Choose, which DanhMuc to update.
     */
    where: DanhMucWhereUniqueInput
  }

  /**
   * DanhMuc updateMany
   */
  export type DanhMucUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DanhMucs.
     */
    data: XOR<DanhMucUpdateManyMutationInput, DanhMucUncheckedUpdateManyInput>
    /**
     * Filter which DanhMucs to update
     */
    where?: DanhMucWhereInput
    /**
     * Limit how many DanhMucs to update.
     */
    limit?: number
  }

  /**
   * DanhMuc upsert
   */
  export type DanhMucUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
    /**
     * The filter to search for the DanhMuc to update in case it exists.
     */
    where: DanhMucWhereUniqueInput
    /**
     * In case the DanhMuc found by the `where` argument doesn't exist, create a new DanhMuc with this data.
     */
    create: XOR<DanhMucCreateInput, DanhMucUncheckedCreateInput>
    /**
     * In case the DanhMuc was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DanhMucUpdateInput, DanhMucUncheckedUpdateInput>
  }

  /**
   * DanhMuc delete
   */
  export type DanhMucDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
    /**
     * Filter which DanhMuc to delete.
     */
    where: DanhMucWhereUniqueInput
  }

  /**
   * DanhMuc deleteMany
   */
  export type DanhMucDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DanhMucs to delete
     */
    where?: DanhMucWhereInput
    /**
     * Limit how many DanhMucs to delete.
     */
    limit?: number
  }

  /**
   * DanhMuc findRaw
   */
  export type DanhMucFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * DanhMuc aggregateRaw
   */
  export type DanhMucAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * DanhMuc.san_phams
   */
  export type DanhMuc$san_phamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    where?: SanPhamWhereInput
    orderBy?: SanPhamOrderByWithRelationInput | SanPhamOrderByWithRelationInput[]
    cursor?: SanPhamWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SanPhamScalarFieldEnum | SanPhamScalarFieldEnum[]
  }

  /**
   * DanhMuc without action
   */
  export type DanhMucDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DanhMuc
     */
    select?: DanhMucSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DanhMuc
     */
    omit?: DanhMucOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DanhMucInclude<ExtArgs> | null
  }


  /**
   * Model HoaDonBan
   */

  export type AggregateHoaDonBan = {
    _count: HoaDonBanCountAggregateOutputType | null
    _avg: HoaDonBanAvgAggregateOutputType | null
    _sum: HoaDonBanSumAggregateOutputType | null
    _min: HoaDonBanMinAggregateOutputType | null
    _max: HoaDonBanMaxAggregateOutputType | null
  }

  export type HoaDonBanAvgAggregateOutputType = {
    tong_tien: number | null
    tien_khach_dua: number | null
  }

  export type HoaDonBanSumAggregateOutputType = {
    tong_tien: number | null
    tien_khach_dua: number | null
  }

  export type HoaDonBanMinAggregateOutputType = {
    id: string | null
    id_nguoi_dung: string | null
    id_khach_hang: string | null
    tong_tien: number | null
    tien_khach_dua: number | null
    phuong_thuc_thanh_toan: string | null
    trang_thai: string | null
    ngay_tao: Date | null
  }

  export type HoaDonBanMaxAggregateOutputType = {
    id: string | null
    id_nguoi_dung: string | null
    id_khach_hang: string | null
    tong_tien: number | null
    tien_khach_dua: number | null
    phuong_thuc_thanh_toan: string | null
    trang_thai: string | null
    ngay_tao: Date | null
  }

  export type HoaDonBanCountAggregateOutputType = {
    id: number
    id_nguoi_dung: number
    id_khach_hang: number
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan: number
    trang_thai: number
    ngay_tao: number
    _all: number
  }


  export type HoaDonBanAvgAggregateInputType = {
    tong_tien?: true
    tien_khach_dua?: true
  }

  export type HoaDonBanSumAggregateInputType = {
    tong_tien?: true
    tien_khach_dua?: true
  }

  export type HoaDonBanMinAggregateInputType = {
    id?: true
    id_nguoi_dung?: true
    id_khach_hang?: true
    tong_tien?: true
    tien_khach_dua?: true
    phuong_thuc_thanh_toan?: true
    trang_thai?: true
    ngay_tao?: true
  }

  export type HoaDonBanMaxAggregateInputType = {
    id?: true
    id_nguoi_dung?: true
    id_khach_hang?: true
    tong_tien?: true
    tien_khach_dua?: true
    phuong_thuc_thanh_toan?: true
    trang_thai?: true
    ngay_tao?: true
  }

  export type HoaDonBanCountAggregateInputType = {
    id?: true
    id_nguoi_dung?: true
    id_khach_hang?: true
    tong_tien?: true
    tien_khach_dua?: true
    phuong_thuc_thanh_toan?: true
    trang_thai?: true
    ngay_tao?: true
    _all?: true
  }

  export type HoaDonBanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HoaDonBan to aggregate.
     */
    where?: HoaDonBanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HoaDonBans to fetch.
     */
    orderBy?: HoaDonBanOrderByWithRelationInput | HoaDonBanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HoaDonBanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HoaDonBans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HoaDonBans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HoaDonBans
    **/
    _count?: true | HoaDonBanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HoaDonBanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HoaDonBanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HoaDonBanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HoaDonBanMaxAggregateInputType
  }

  export type GetHoaDonBanAggregateType<T extends HoaDonBanAggregateArgs> = {
        [P in keyof T & keyof AggregateHoaDonBan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHoaDonBan[P]>
      : GetScalarType<T[P], AggregateHoaDonBan[P]>
  }




  export type HoaDonBanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HoaDonBanWhereInput
    orderBy?: HoaDonBanOrderByWithAggregationInput | HoaDonBanOrderByWithAggregationInput[]
    by: HoaDonBanScalarFieldEnum[] | HoaDonBanScalarFieldEnum
    having?: HoaDonBanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HoaDonBanCountAggregateInputType | true
    _avg?: HoaDonBanAvgAggregateInputType
    _sum?: HoaDonBanSumAggregateInputType
    _min?: HoaDonBanMinAggregateInputType
    _max?: HoaDonBanMaxAggregateInputType
  }

  export type HoaDonBanGroupByOutputType = {
    id: string
    id_nguoi_dung: string
    id_khach_hang: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan: string
    trang_thai: string
    ngay_tao: Date
    _count: HoaDonBanCountAggregateOutputType | null
    _avg: HoaDonBanAvgAggregateOutputType | null
    _sum: HoaDonBanSumAggregateOutputType | null
    _min: HoaDonBanMinAggregateOutputType | null
    _max: HoaDonBanMaxAggregateOutputType | null
  }

  type GetHoaDonBanGroupByPayload<T extends HoaDonBanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HoaDonBanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HoaDonBanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HoaDonBanGroupByOutputType[P]>
            : GetScalarType<T[P], HoaDonBanGroupByOutputType[P]>
        }
      >
    >


  export type HoaDonBanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_nguoi_dung?: boolean
    id_khach_hang?: boolean
    tong_tien?: boolean
    tien_khach_dua?: boolean
    phuong_thuc_thanh_toan?: boolean
    trang_thai?: boolean
    ngay_tao?: boolean
    nguoi_dung?: boolean | NguoiDungDefaultArgs<ExtArgs>
    khach_hang?: boolean | HoaDonBan$khach_hangArgs<ExtArgs>
    chi_tiet_hoa_dons?: boolean | HoaDonBan$chi_tiet_hoa_donsArgs<ExtArgs>
    _count?: boolean | HoaDonBanCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["hoaDonBan"]>



  export type HoaDonBanSelectScalar = {
    id?: boolean
    id_nguoi_dung?: boolean
    id_khach_hang?: boolean
    tong_tien?: boolean
    tien_khach_dua?: boolean
    phuong_thuc_thanh_toan?: boolean
    trang_thai?: boolean
    ngay_tao?: boolean
  }

  export type HoaDonBanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "id_nguoi_dung" | "id_khach_hang" | "tong_tien" | "tien_khach_dua" | "phuong_thuc_thanh_toan" | "trang_thai" | "ngay_tao", ExtArgs["result"]["hoaDonBan"]>
  export type HoaDonBanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    nguoi_dung?: boolean | NguoiDungDefaultArgs<ExtArgs>
    khach_hang?: boolean | HoaDonBan$khach_hangArgs<ExtArgs>
    chi_tiet_hoa_dons?: boolean | HoaDonBan$chi_tiet_hoa_donsArgs<ExtArgs>
    _count?: boolean | HoaDonBanCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $HoaDonBanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HoaDonBan"
    objects: {
      nguoi_dung: Prisma.$NguoiDungPayload<ExtArgs>
      khach_hang: Prisma.$KhachHangPayload<ExtArgs> | null
      chi_tiet_hoa_dons: Prisma.$ChiTietHoaDonPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      id_nguoi_dung: string
      id_khach_hang: string
      tong_tien: number
      tien_khach_dua: number
      phuong_thuc_thanh_toan: string
      trang_thai: string
      ngay_tao: Date
    }, ExtArgs["result"]["hoaDonBan"]>
    composites: {}
  }

  type HoaDonBanGetPayload<S extends boolean | null | undefined | HoaDonBanDefaultArgs> = $Result.GetResult<Prisma.$HoaDonBanPayload, S>

  type HoaDonBanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HoaDonBanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HoaDonBanCountAggregateInputType | true
    }

  export interface HoaDonBanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HoaDonBan'], meta: { name: 'HoaDonBan' } }
    /**
     * Find zero or one HoaDonBan that matches the filter.
     * @param {HoaDonBanFindUniqueArgs} args - Arguments to find a HoaDonBan
     * @example
     * // Get one HoaDonBan
     * const hoaDonBan = await prisma.hoaDonBan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HoaDonBanFindUniqueArgs>(args: SelectSubset<T, HoaDonBanFindUniqueArgs<ExtArgs>>): Prisma__HoaDonBanClient<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one HoaDonBan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HoaDonBanFindUniqueOrThrowArgs} args - Arguments to find a HoaDonBan
     * @example
     * // Get one HoaDonBan
     * const hoaDonBan = await prisma.hoaDonBan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HoaDonBanFindUniqueOrThrowArgs>(args: SelectSubset<T, HoaDonBanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HoaDonBanClient<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HoaDonBan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HoaDonBanFindFirstArgs} args - Arguments to find a HoaDonBan
     * @example
     * // Get one HoaDonBan
     * const hoaDonBan = await prisma.hoaDonBan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HoaDonBanFindFirstArgs>(args?: SelectSubset<T, HoaDonBanFindFirstArgs<ExtArgs>>): Prisma__HoaDonBanClient<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HoaDonBan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HoaDonBanFindFirstOrThrowArgs} args - Arguments to find a HoaDonBan
     * @example
     * // Get one HoaDonBan
     * const hoaDonBan = await prisma.hoaDonBan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HoaDonBanFindFirstOrThrowArgs>(args?: SelectSubset<T, HoaDonBanFindFirstOrThrowArgs<ExtArgs>>): Prisma__HoaDonBanClient<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more HoaDonBans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HoaDonBanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HoaDonBans
     * const hoaDonBans = await prisma.hoaDonBan.findMany()
     * 
     * // Get first 10 HoaDonBans
     * const hoaDonBans = await prisma.hoaDonBan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const hoaDonBanWithIdOnly = await prisma.hoaDonBan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HoaDonBanFindManyArgs>(args?: SelectSubset<T, HoaDonBanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a HoaDonBan.
     * @param {HoaDonBanCreateArgs} args - Arguments to create a HoaDonBan.
     * @example
     * // Create one HoaDonBan
     * const HoaDonBan = await prisma.hoaDonBan.create({
     *   data: {
     *     // ... data to create a HoaDonBan
     *   }
     * })
     * 
     */
    create<T extends HoaDonBanCreateArgs>(args: SelectSubset<T, HoaDonBanCreateArgs<ExtArgs>>): Prisma__HoaDonBanClient<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many HoaDonBans.
     * @param {HoaDonBanCreateManyArgs} args - Arguments to create many HoaDonBans.
     * @example
     * // Create many HoaDonBans
     * const hoaDonBan = await prisma.hoaDonBan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HoaDonBanCreateManyArgs>(args?: SelectSubset<T, HoaDonBanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a HoaDonBan.
     * @param {HoaDonBanDeleteArgs} args - Arguments to delete one HoaDonBan.
     * @example
     * // Delete one HoaDonBan
     * const HoaDonBan = await prisma.hoaDonBan.delete({
     *   where: {
     *     // ... filter to delete one HoaDonBan
     *   }
     * })
     * 
     */
    delete<T extends HoaDonBanDeleteArgs>(args: SelectSubset<T, HoaDonBanDeleteArgs<ExtArgs>>): Prisma__HoaDonBanClient<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one HoaDonBan.
     * @param {HoaDonBanUpdateArgs} args - Arguments to update one HoaDonBan.
     * @example
     * // Update one HoaDonBan
     * const hoaDonBan = await prisma.hoaDonBan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HoaDonBanUpdateArgs>(args: SelectSubset<T, HoaDonBanUpdateArgs<ExtArgs>>): Prisma__HoaDonBanClient<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more HoaDonBans.
     * @param {HoaDonBanDeleteManyArgs} args - Arguments to filter HoaDonBans to delete.
     * @example
     * // Delete a few HoaDonBans
     * const { count } = await prisma.hoaDonBan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HoaDonBanDeleteManyArgs>(args?: SelectSubset<T, HoaDonBanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HoaDonBans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HoaDonBanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HoaDonBans
     * const hoaDonBan = await prisma.hoaDonBan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HoaDonBanUpdateManyArgs>(args: SelectSubset<T, HoaDonBanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one HoaDonBan.
     * @param {HoaDonBanUpsertArgs} args - Arguments to update or create a HoaDonBan.
     * @example
     * // Update or create a HoaDonBan
     * const hoaDonBan = await prisma.hoaDonBan.upsert({
     *   create: {
     *     // ... data to create a HoaDonBan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HoaDonBan we want to update
     *   }
     * })
     */
    upsert<T extends HoaDonBanUpsertArgs>(args: SelectSubset<T, HoaDonBanUpsertArgs<ExtArgs>>): Prisma__HoaDonBanClient<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more HoaDonBans that matches the filter.
     * @param {HoaDonBanFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const hoaDonBan = await prisma.hoaDonBan.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: HoaDonBanFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a HoaDonBan.
     * @param {HoaDonBanAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const hoaDonBan = await prisma.hoaDonBan.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: HoaDonBanAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of HoaDonBans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HoaDonBanCountArgs} args - Arguments to filter HoaDonBans to count.
     * @example
     * // Count the number of HoaDonBans
     * const count = await prisma.hoaDonBan.count({
     *   where: {
     *     // ... the filter for the HoaDonBans we want to count
     *   }
     * })
    **/
    count<T extends HoaDonBanCountArgs>(
      args?: Subset<T, HoaDonBanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HoaDonBanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HoaDonBan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HoaDonBanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends HoaDonBanAggregateArgs>(args: Subset<T, HoaDonBanAggregateArgs>): Prisma.PrismaPromise<GetHoaDonBanAggregateType<T>>

    /**
     * Group by HoaDonBan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HoaDonBanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends HoaDonBanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HoaDonBanGroupByArgs['orderBy'] }
        : { orderBy?: HoaDonBanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, HoaDonBanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHoaDonBanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HoaDonBan model
   */
  readonly fields: HoaDonBanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HoaDonBan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HoaDonBanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    nguoi_dung<T extends NguoiDungDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NguoiDungDefaultArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    khach_hang<T extends HoaDonBan$khach_hangArgs<ExtArgs> = {}>(args?: Subset<T, HoaDonBan$khach_hangArgs<ExtArgs>>): Prisma__KhachHangClient<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    chi_tiet_hoa_dons<T extends HoaDonBan$chi_tiet_hoa_donsArgs<ExtArgs> = {}>(args?: Subset<T, HoaDonBan$chi_tiet_hoa_donsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the HoaDonBan model
   */
  interface HoaDonBanFieldRefs {
    readonly id: FieldRef<"HoaDonBan", 'String'>
    readonly id_nguoi_dung: FieldRef<"HoaDonBan", 'String'>
    readonly id_khach_hang: FieldRef<"HoaDonBan", 'String'>
    readonly tong_tien: FieldRef<"HoaDonBan", 'Float'>
    readonly tien_khach_dua: FieldRef<"HoaDonBan", 'Float'>
    readonly phuong_thuc_thanh_toan: FieldRef<"HoaDonBan", 'String'>
    readonly trang_thai: FieldRef<"HoaDonBan", 'String'>
    readonly ngay_tao: FieldRef<"HoaDonBan", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * HoaDonBan findUnique
   */
  export type HoaDonBanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    /**
     * Filter, which HoaDonBan to fetch.
     */
    where: HoaDonBanWhereUniqueInput
  }

  /**
   * HoaDonBan findUniqueOrThrow
   */
  export type HoaDonBanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    /**
     * Filter, which HoaDonBan to fetch.
     */
    where: HoaDonBanWhereUniqueInput
  }

  /**
   * HoaDonBan findFirst
   */
  export type HoaDonBanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    /**
     * Filter, which HoaDonBan to fetch.
     */
    where?: HoaDonBanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HoaDonBans to fetch.
     */
    orderBy?: HoaDonBanOrderByWithRelationInput | HoaDonBanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HoaDonBans.
     */
    cursor?: HoaDonBanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HoaDonBans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HoaDonBans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HoaDonBans.
     */
    distinct?: HoaDonBanScalarFieldEnum | HoaDonBanScalarFieldEnum[]
  }

  /**
   * HoaDonBan findFirstOrThrow
   */
  export type HoaDonBanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    /**
     * Filter, which HoaDonBan to fetch.
     */
    where?: HoaDonBanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HoaDonBans to fetch.
     */
    orderBy?: HoaDonBanOrderByWithRelationInput | HoaDonBanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HoaDonBans.
     */
    cursor?: HoaDonBanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HoaDonBans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HoaDonBans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HoaDonBans.
     */
    distinct?: HoaDonBanScalarFieldEnum | HoaDonBanScalarFieldEnum[]
  }

  /**
   * HoaDonBan findMany
   */
  export type HoaDonBanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    /**
     * Filter, which HoaDonBans to fetch.
     */
    where?: HoaDonBanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HoaDonBans to fetch.
     */
    orderBy?: HoaDonBanOrderByWithRelationInput | HoaDonBanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HoaDonBans.
     */
    cursor?: HoaDonBanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HoaDonBans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HoaDonBans.
     */
    skip?: number
    distinct?: HoaDonBanScalarFieldEnum | HoaDonBanScalarFieldEnum[]
  }

  /**
   * HoaDonBan create
   */
  export type HoaDonBanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    /**
     * The data needed to create a HoaDonBan.
     */
    data: XOR<HoaDonBanCreateInput, HoaDonBanUncheckedCreateInput>
  }

  /**
   * HoaDonBan createMany
   */
  export type HoaDonBanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HoaDonBans.
     */
    data: HoaDonBanCreateManyInput | HoaDonBanCreateManyInput[]
  }

  /**
   * HoaDonBan update
   */
  export type HoaDonBanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    /**
     * The data needed to update a HoaDonBan.
     */
    data: XOR<HoaDonBanUpdateInput, HoaDonBanUncheckedUpdateInput>
    /**
     * Choose, which HoaDonBan to update.
     */
    where: HoaDonBanWhereUniqueInput
  }

  /**
   * HoaDonBan updateMany
   */
  export type HoaDonBanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HoaDonBans.
     */
    data: XOR<HoaDonBanUpdateManyMutationInput, HoaDonBanUncheckedUpdateManyInput>
    /**
     * Filter which HoaDonBans to update
     */
    where?: HoaDonBanWhereInput
    /**
     * Limit how many HoaDonBans to update.
     */
    limit?: number
  }

  /**
   * HoaDonBan upsert
   */
  export type HoaDonBanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    /**
     * The filter to search for the HoaDonBan to update in case it exists.
     */
    where: HoaDonBanWhereUniqueInput
    /**
     * In case the HoaDonBan found by the `where` argument doesn't exist, create a new HoaDonBan with this data.
     */
    create: XOR<HoaDonBanCreateInput, HoaDonBanUncheckedCreateInput>
    /**
     * In case the HoaDonBan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HoaDonBanUpdateInput, HoaDonBanUncheckedUpdateInput>
  }

  /**
   * HoaDonBan delete
   */
  export type HoaDonBanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    /**
     * Filter which HoaDonBan to delete.
     */
    where: HoaDonBanWhereUniqueInput
  }

  /**
   * HoaDonBan deleteMany
   */
  export type HoaDonBanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HoaDonBans to delete
     */
    where?: HoaDonBanWhereInput
    /**
     * Limit how many HoaDonBans to delete.
     */
    limit?: number
  }

  /**
   * HoaDonBan findRaw
   */
  export type HoaDonBanFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * HoaDonBan aggregateRaw
   */
  export type HoaDonBanAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * HoaDonBan.khach_hang
   */
  export type HoaDonBan$khach_hangArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    where?: KhachHangWhereInput
  }

  /**
   * HoaDonBan.chi_tiet_hoa_dons
   */
  export type HoaDonBan$chi_tiet_hoa_donsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    where?: ChiTietHoaDonWhereInput
    orderBy?: ChiTietHoaDonOrderByWithRelationInput | ChiTietHoaDonOrderByWithRelationInput[]
    cursor?: ChiTietHoaDonWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChiTietHoaDonScalarFieldEnum | ChiTietHoaDonScalarFieldEnum[]
  }

  /**
   * HoaDonBan without action
   */
  export type HoaDonBanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
  }


  /**
   * Model KhachHang
   */

  export type AggregateKhachHang = {
    _count: KhachHangCountAggregateOutputType | null
    _avg: KhachHangAvgAggregateOutputType | null
    _sum: KhachHangSumAggregateOutputType | null
    _min: KhachHangMinAggregateOutputType | null
    _max: KhachHangMaxAggregateOutputType | null
  }

  export type KhachHangAvgAggregateOutputType = {
    tien_no: number | null
    diem_tich_luy: number | null
  }

  export type KhachHangSumAggregateOutputType = {
    tien_no: number | null
    diem_tich_luy: number | null
  }

  export type KhachHangMinAggregateOutputType = {
    id: string | null
    ten_khach_hang: string | null
    so_dien_thoai: string | null
    tien_no: number | null
    diem_tich_luy: number | null
    ngay_tao: Date | null
  }

  export type KhachHangMaxAggregateOutputType = {
    id: string | null
    ten_khach_hang: string | null
    so_dien_thoai: string | null
    tien_no: number | null
    diem_tich_luy: number | null
    ngay_tao: Date | null
  }

  export type KhachHangCountAggregateOutputType = {
    id: number
    ten_khach_hang: number
    so_dien_thoai: number
    tien_no: number
    diem_tich_luy: number
    ngay_tao: number
    _all: number
  }


  export type KhachHangAvgAggregateInputType = {
    tien_no?: true
    diem_tich_luy?: true
  }

  export type KhachHangSumAggregateInputType = {
    tien_no?: true
    diem_tich_luy?: true
  }

  export type KhachHangMinAggregateInputType = {
    id?: true
    ten_khach_hang?: true
    so_dien_thoai?: true
    tien_no?: true
    diem_tich_luy?: true
    ngay_tao?: true
  }

  export type KhachHangMaxAggregateInputType = {
    id?: true
    ten_khach_hang?: true
    so_dien_thoai?: true
    tien_no?: true
    diem_tich_luy?: true
    ngay_tao?: true
  }

  export type KhachHangCountAggregateInputType = {
    id?: true
    ten_khach_hang?: true
    so_dien_thoai?: true
    tien_no?: true
    diem_tich_luy?: true
    ngay_tao?: true
    _all?: true
  }

  export type KhachHangAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KhachHang to aggregate.
     */
    where?: KhachHangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KhachHangs to fetch.
     */
    orderBy?: KhachHangOrderByWithRelationInput | KhachHangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KhachHangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KhachHangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KhachHangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned KhachHangs
    **/
    _count?: true | KhachHangCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KhachHangAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KhachHangSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KhachHangMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KhachHangMaxAggregateInputType
  }

  export type GetKhachHangAggregateType<T extends KhachHangAggregateArgs> = {
        [P in keyof T & keyof AggregateKhachHang]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKhachHang[P]>
      : GetScalarType<T[P], AggregateKhachHang[P]>
  }




  export type KhachHangGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KhachHangWhereInput
    orderBy?: KhachHangOrderByWithAggregationInput | KhachHangOrderByWithAggregationInput[]
    by: KhachHangScalarFieldEnum[] | KhachHangScalarFieldEnum
    having?: KhachHangScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KhachHangCountAggregateInputType | true
    _avg?: KhachHangAvgAggregateInputType
    _sum?: KhachHangSumAggregateInputType
    _min?: KhachHangMinAggregateInputType
    _max?: KhachHangMaxAggregateInputType
  }

  export type KhachHangGroupByOutputType = {
    id: string
    ten_khach_hang: string
    so_dien_thoai: string
    tien_no: number
    diem_tich_luy: number
    ngay_tao: Date
    _count: KhachHangCountAggregateOutputType | null
    _avg: KhachHangAvgAggregateOutputType | null
    _sum: KhachHangSumAggregateOutputType | null
    _min: KhachHangMinAggregateOutputType | null
    _max: KhachHangMaxAggregateOutputType | null
  }

  type GetKhachHangGroupByPayload<T extends KhachHangGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KhachHangGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KhachHangGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KhachHangGroupByOutputType[P]>
            : GetScalarType<T[P], KhachHangGroupByOutputType[P]>
        }
      >
    >


  export type KhachHangSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ten_khach_hang?: boolean
    so_dien_thoai?: boolean
    tien_no?: boolean
    diem_tich_luy?: boolean
    ngay_tao?: boolean
    hoa_don_bans?: boolean | KhachHang$hoa_don_bansArgs<ExtArgs>
    _count?: boolean | KhachHangCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["khachHang"]>



  export type KhachHangSelectScalar = {
    id?: boolean
    ten_khach_hang?: boolean
    so_dien_thoai?: boolean
    tien_no?: boolean
    diem_tich_luy?: boolean
    ngay_tao?: boolean
  }

  export type KhachHangOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "ten_khach_hang" | "so_dien_thoai" | "tien_no" | "diem_tich_luy" | "ngay_tao", ExtArgs["result"]["khachHang"]>
  export type KhachHangInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    hoa_don_bans?: boolean | KhachHang$hoa_don_bansArgs<ExtArgs>
    _count?: boolean | KhachHangCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $KhachHangPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "KhachHang"
    objects: {
      hoa_don_bans: Prisma.$HoaDonBanPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ten_khach_hang: string
      so_dien_thoai: string
      tien_no: number
      diem_tich_luy: number
      ngay_tao: Date
    }, ExtArgs["result"]["khachHang"]>
    composites: {}
  }

  type KhachHangGetPayload<S extends boolean | null | undefined | KhachHangDefaultArgs> = $Result.GetResult<Prisma.$KhachHangPayload, S>

  type KhachHangCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KhachHangFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KhachHangCountAggregateInputType | true
    }

  export interface KhachHangDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['KhachHang'], meta: { name: 'KhachHang' } }
    /**
     * Find zero or one KhachHang that matches the filter.
     * @param {KhachHangFindUniqueArgs} args - Arguments to find a KhachHang
     * @example
     * // Get one KhachHang
     * const khachHang = await prisma.khachHang.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KhachHangFindUniqueArgs>(args: SelectSubset<T, KhachHangFindUniqueArgs<ExtArgs>>): Prisma__KhachHangClient<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one KhachHang that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KhachHangFindUniqueOrThrowArgs} args - Arguments to find a KhachHang
     * @example
     * // Get one KhachHang
     * const khachHang = await prisma.khachHang.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KhachHangFindUniqueOrThrowArgs>(args: SelectSubset<T, KhachHangFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KhachHangClient<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KhachHang that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KhachHangFindFirstArgs} args - Arguments to find a KhachHang
     * @example
     * // Get one KhachHang
     * const khachHang = await prisma.khachHang.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KhachHangFindFirstArgs>(args?: SelectSubset<T, KhachHangFindFirstArgs<ExtArgs>>): Prisma__KhachHangClient<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KhachHang that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KhachHangFindFirstOrThrowArgs} args - Arguments to find a KhachHang
     * @example
     * // Get one KhachHang
     * const khachHang = await prisma.khachHang.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KhachHangFindFirstOrThrowArgs>(args?: SelectSubset<T, KhachHangFindFirstOrThrowArgs<ExtArgs>>): Prisma__KhachHangClient<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more KhachHangs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KhachHangFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all KhachHangs
     * const khachHangs = await prisma.khachHang.findMany()
     * 
     * // Get first 10 KhachHangs
     * const khachHangs = await prisma.khachHang.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const khachHangWithIdOnly = await prisma.khachHang.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KhachHangFindManyArgs>(args?: SelectSubset<T, KhachHangFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a KhachHang.
     * @param {KhachHangCreateArgs} args - Arguments to create a KhachHang.
     * @example
     * // Create one KhachHang
     * const KhachHang = await prisma.khachHang.create({
     *   data: {
     *     // ... data to create a KhachHang
     *   }
     * })
     * 
     */
    create<T extends KhachHangCreateArgs>(args: SelectSubset<T, KhachHangCreateArgs<ExtArgs>>): Prisma__KhachHangClient<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many KhachHangs.
     * @param {KhachHangCreateManyArgs} args - Arguments to create many KhachHangs.
     * @example
     * // Create many KhachHangs
     * const khachHang = await prisma.khachHang.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KhachHangCreateManyArgs>(args?: SelectSubset<T, KhachHangCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a KhachHang.
     * @param {KhachHangDeleteArgs} args - Arguments to delete one KhachHang.
     * @example
     * // Delete one KhachHang
     * const KhachHang = await prisma.khachHang.delete({
     *   where: {
     *     // ... filter to delete one KhachHang
     *   }
     * })
     * 
     */
    delete<T extends KhachHangDeleteArgs>(args: SelectSubset<T, KhachHangDeleteArgs<ExtArgs>>): Prisma__KhachHangClient<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one KhachHang.
     * @param {KhachHangUpdateArgs} args - Arguments to update one KhachHang.
     * @example
     * // Update one KhachHang
     * const khachHang = await prisma.khachHang.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KhachHangUpdateArgs>(args: SelectSubset<T, KhachHangUpdateArgs<ExtArgs>>): Prisma__KhachHangClient<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more KhachHangs.
     * @param {KhachHangDeleteManyArgs} args - Arguments to filter KhachHangs to delete.
     * @example
     * // Delete a few KhachHangs
     * const { count } = await prisma.khachHang.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KhachHangDeleteManyArgs>(args?: SelectSubset<T, KhachHangDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KhachHangs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KhachHangUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many KhachHangs
     * const khachHang = await prisma.khachHang.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KhachHangUpdateManyArgs>(args: SelectSubset<T, KhachHangUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one KhachHang.
     * @param {KhachHangUpsertArgs} args - Arguments to update or create a KhachHang.
     * @example
     * // Update or create a KhachHang
     * const khachHang = await prisma.khachHang.upsert({
     *   create: {
     *     // ... data to create a KhachHang
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the KhachHang we want to update
     *   }
     * })
     */
    upsert<T extends KhachHangUpsertArgs>(args: SelectSubset<T, KhachHangUpsertArgs<ExtArgs>>): Prisma__KhachHangClient<$Result.GetResult<Prisma.$KhachHangPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more KhachHangs that matches the filter.
     * @param {KhachHangFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const khachHang = await prisma.khachHang.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: KhachHangFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a KhachHang.
     * @param {KhachHangAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const khachHang = await prisma.khachHang.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: KhachHangAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of KhachHangs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KhachHangCountArgs} args - Arguments to filter KhachHangs to count.
     * @example
     * // Count the number of KhachHangs
     * const count = await prisma.khachHang.count({
     *   where: {
     *     // ... the filter for the KhachHangs we want to count
     *   }
     * })
    **/
    count<T extends KhachHangCountArgs>(
      args?: Subset<T, KhachHangCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KhachHangCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a KhachHang.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KhachHangAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends KhachHangAggregateArgs>(args: Subset<T, KhachHangAggregateArgs>): Prisma.PrismaPromise<GetKhachHangAggregateType<T>>

    /**
     * Group by KhachHang.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KhachHangGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends KhachHangGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KhachHangGroupByArgs['orderBy'] }
        : { orderBy?: KhachHangGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, KhachHangGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKhachHangGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the KhachHang model
   */
  readonly fields: KhachHangFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for KhachHang.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KhachHangClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    hoa_don_bans<T extends KhachHang$hoa_don_bansArgs<ExtArgs> = {}>(args?: Subset<T, KhachHang$hoa_don_bansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the KhachHang model
   */
  interface KhachHangFieldRefs {
    readonly id: FieldRef<"KhachHang", 'String'>
    readonly ten_khach_hang: FieldRef<"KhachHang", 'String'>
    readonly so_dien_thoai: FieldRef<"KhachHang", 'String'>
    readonly tien_no: FieldRef<"KhachHang", 'Float'>
    readonly diem_tich_luy: FieldRef<"KhachHang", 'Int'>
    readonly ngay_tao: FieldRef<"KhachHang", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * KhachHang findUnique
   */
  export type KhachHangFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    /**
     * Filter, which KhachHang to fetch.
     */
    where: KhachHangWhereUniqueInput
  }

  /**
   * KhachHang findUniqueOrThrow
   */
  export type KhachHangFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    /**
     * Filter, which KhachHang to fetch.
     */
    where: KhachHangWhereUniqueInput
  }

  /**
   * KhachHang findFirst
   */
  export type KhachHangFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    /**
     * Filter, which KhachHang to fetch.
     */
    where?: KhachHangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KhachHangs to fetch.
     */
    orderBy?: KhachHangOrderByWithRelationInput | KhachHangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KhachHangs.
     */
    cursor?: KhachHangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KhachHangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KhachHangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KhachHangs.
     */
    distinct?: KhachHangScalarFieldEnum | KhachHangScalarFieldEnum[]
  }

  /**
   * KhachHang findFirstOrThrow
   */
  export type KhachHangFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    /**
     * Filter, which KhachHang to fetch.
     */
    where?: KhachHangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KhachHangs to fetch.
     */
    orderBy?: KhachHangOrderByWithRelationInput | KhachHangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KhachHangs.
     */
    cursor?: KhachHangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KhachHangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KhachHangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KhachHangs.
     */
    distinct?: KhachHangScalarFieldEnum | KhachHangScalarFieldEnum[]
  }

  /**
   * KhachHang findMany
   */
  export type KhachHangFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    /**
     * Filter, which KhachHangs to fetch.
     */
    where?: KhachHangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KhachHangs to fetch.
     */
    orderBy?: KhachHangOrderByWithRelationInput | KhachHangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing KhachHangs.
     */
    cursor?: KhachHangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KhachHangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KhachHangs.
     */
    skip?: number
    distinct?: KhachHangScalarFieldEnum | KhachHangScalarFieldEnum[]
  }

  /**
   * KhachHang create
   */
  export type KhachHangCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    /**
     * The data needed to create a KhachHang.
     */
    data: XOR<KhachHangCreateInput, KhachHangUncheckedCreateInput>
  }

  /**
   * KhachHang createMany
   */
  export type KhachHangCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many KhachHangs.
     */
    data: KhachHangCreateManyInput | KhachHangCreateManyInput[]
  }

  /**
   * KhachHang update
   */
  export type KhachHangUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    /**
     * The data needed to update a KhachHang.
     */
    data: XOR<KhachHangUpdateInput, KhachHangUncheckedUpdateInput>
    /**
     * Choose, which KhachHang to update.
     */
    where: KhachHangWhereUniqueInput
  }

  /**
   * KhachHang updateMany
   */
  export type KhachHangUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update KhachHangs.
     */
    data: XOR<KhachHangUpdateManyMutationInput, KhachHangUncheckedUpdateManyInput>
    /**
     * Filter which KhachHangs to update
     */
    where?: KhachHangWhereInput
    /**
     * Limit how many KhachHangs to update.
     */
    limit?: number
  }

  /**
   * KhachHang upsert
   */
  export type KhachHangUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    /**
     * The filter to search for the KhachHang to update in case it exists.
     */
    where: KhachHangWhereUniqueInput
    /**
     * In case the KhachHang found by the `where` argument doesn't exist, create a new KhachHang with this data.
     */
    create: XOR<KhachHangCreateInput, KhachHangUncheckedCreateInput>
    /**
     * In case the KhachHang was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KhachHangUpdateInput, KhachHangUncheckedUpdateInput>
  }

  /**
   * KhachHang delete
   */
  export type KhachHangDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
    /**
     * Filter which KhachHang to delete.
     */
    where: KhachHangWhereUniqueInput
  }

  /**
   * KhachHang deleteMany
   */
  export type KhachHangDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KhachHangs to delete
     */
    where?: KhachHangWhereInput
    /**
     * Limit how many KhachHangs to delete.
     */
    limit?: number
  }

  /**
   * KhachHang findRaw
   */
  export type KhachHangFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * KhachHang aggregateRaw
   */
  export type KhachHangAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * KhachHang.hoa_don_bans
   */
  export type KhachHang$hoa_don_bansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    where?: HoaDonBanWhereInput
    orderBy?: HoaDonBanOrderByWithRelationInput | HoaDonBanOrderByWithRelationInput[]
    cursor?: HoaDonBanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HoaDonBanScalarFieldEnum | HoaDonBanScalarFieldEnum[]
  }

  /**
   * KhachHang without action
   */
  export type KhachHangDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KhachHang
     */
    select?: KhachHangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KhachHang
     */
    omit?: KhachHangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KhachHangInclude<ExtArgs> | null
  }


  /**
   * Model NguoiDung
   */

  export type AggregateNguoiDung = {
    _count: NguoiDungCountAggregateOutputType | null
    _min: NguoiDungMinAggregateOutputType | null
    _max: NguoiDungMaxAggregateOutputType | null
  }

  export type NguoiDungMinAggregateOutputType = {
    id: string | null
    ten_dang_nhap: string | null
    mat_khau: string | null
    ho_ten: string | null
    vai_tro: $Enums.VaiTro | null
    ngay_tao: Date | null
    gioi_tinh: $Enums.isGender | null
    email: string | null
    so_dien_thoai: string | null
    ngay_cap_nhat: Date | null
    id_mxh: string | null
    loai_mxh: $Enums.loaiXh | null
  }

  export type NguoiDungMaxAggregateOutputType = {
    id: string | null
    ten_dang_nhap: string | null
    mat_khau: string | null
    ho_ten: string | null
    vai_tro: $Enums.VaiTro | null
    ngay_tao: Date | null
    gioi_tinh: $Enums.isGender | null
    email: string | null
    so_dien_thoai: string | null
    ngay_cap_nhat: Date | null
    id_mxh: string | null
    loai_mxh: $Enums.loaiXh | null
  }

  export type NguoiDungCountAggregateOutputType = {
    id: number
    ten_dang_nhap: number
    mat_khau: number
    ho_ten: number
    vai_tro: number
    ngay_tao: number
    gioi_tinh: number
    email: number
    so_dien_thoai: number
    ngay_cap_nhat: number
    id_mxh: number
    loai_mxh: number
    _all: number
  }


  export type NguoiDungMinAggregateInputType = {
    id?: true
    ten_dang_nhap?: true
    mat_khau?: true
    ho_ten?: true
    vai_tro?: true
    ngay_tao?: true
    gioi_tinh?: true
    email?: true
    so_dien_thoai?: true
    ngay_cap_nhat?: true
    id_mxh?: true
    loai_mxh?: true
  }

  export type NguoiDungMaxAggregateInputType = {
    id?: true
    ten_dang_nhap?: true
    mat_khau?: true
    ho_ten?: true
    vai_tro?: true
    ngay_tao?: true
    gioi_tinh?: true
    email?: true
    so_dien_thoai?: true
    ngay_cap_nhat?: true
    id_mxh?: true
    loai_mxh?: true
  }

  export type NguoiDungCountAggregateInputType = {
    id?: true
    ten_dang_nhap?: true
    mat_khau?: true
    ho_ten?: true
    vai_tro?: true
    ngay_tao?: true
    gioi_tinh?: true
    email?: true
    so_dien_thoai?: true
    ngay_cap_nhat?: true
    id_mxh?: true
    loai_mxh?: true
    _all?: true
  }

  export type NguoiDungAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NguoiDung to aggregate.
     */
    where?: NguoiDungWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NguoiDungs to fetch.
     */
    orderBy?: NguoiDungOrderByWithRelationInput | NguoiDungOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NguoiDungWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NguoiDungs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NguoiDungs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NguoiDungs
    **/
    _count?: true | NguoiDungCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NguoiDungMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NguoiDungMaxAggregateInputType
  }

  export type GetNguoiDungAggregateType<T extends NguoiDungAggregateArgs> = {
        [P in keyof T & keyof AggregateNguoiDung]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNguoiDung[P]>
      : GetScalarType<T[P], AggregateNguoiDung[P]>
  }




  export type NguoiDungGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NguoiDungWhereInput
    orderBy?: NguoiDungOrderByWithAggregationInput | NguoiDungOrderByWithAggregationInput[]
    by: NguoiDungScalarFieldEnum[] | NguoiDungScalarFieldEnum
    having?: NguoiDungScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NguoiDungCountAggregateInputType | true
    _min?: NguoiDungMinAggregateInputType
    _max?: NguoiDungMaxAggregateInputType
  }

  export type NguoiDungGroupByOutputType = {
    id: string
    ten_dang_nhap: string
    mat_khau: string | null
    ho_ten: string | null
    vai_tro: $Enums.VaiTro
    ngay_tao: Date
    gioi_tinh: $Enums.isGender | null
    email: string | null
    so_dien_thoai: string | null
    ngay_cap_nhat: Date
    id_mxh: string | null
    loai_mxh: $Enums.loaiXh | null
    _count: NguoiDungCountAggregateOutputType | null
    _min: NguoiDungMinAggregateOutputType | null
    _max: NguoiDungMaxAggregateOutputType | null
  }

  type GetNguoiDungGroupByPayload<T extends NguoiDungGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NguoiDungGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NguoiDungGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NguoiDungGroupByOutputType[P]>
            : GetScalarType<T[P], NguoiDungGroupByOutputType[P]>
        }
      >
    >


  export type NguoiDungSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ten_dang_nhap?: boolean
    mat_khau?: boolean
    ho_ten?: boolean
    vai_tro?: boolean
    ngay_tao?: boolean
    gioi_tinh?: boolean
    email?: boolean
    so_dien_thoai?: boolean
    ngay_cap_nhat?: boolean
    id_mxh?: boolean
    loai_mxh?: boolean
    phieu_nhap_khos?: boolean | NguoiDung$phieu_nhap_khosArgs<ExtArgs>
    hoa_don_bans?: boolean | NguoiDung$hoa_don_bansArgs<ExtArgs>
    _count?: boolean | NguoiDungCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["nguoiDung"]>



  export type NguoiDungSelectScalar = {
    id?: boolean
    ten_dang_nhap?: boolean
    mat_khau?: boolean
    ho_ten?: boolean
    vai_tro?: boolean
    ngay_tao?: boolean
    gioi_tinh?: boolean
    email?: boolean
    so_dien_thoai?: boolean
    ngay_cap_nhat?: boolean
    id_mxh?: boolean
    loai_mxh?: boolean
  }

  export type NguoiDungOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "ten_dang_nhap" | "mat_khau" | "ho_ten" | "vai_tro" | "ngay_tao" | "gioi_tinh" | "email" | "so_dien_thoai" | "ngay_cap_nhat" | "id_mxh" | "loai_mxh", ExtArgs["result"]["nguoiDung"]>
  export type NguoiDungInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    phieu_nhap_khos?: boolean | NguoiDung$phieu_nhap_khosArgs<ExtArgs>
    hoa_don_bans?: boolean | NguoiDung$hoa_don_bansArgs<ExtArgs>
    _count?: boolean | NguoiDungCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $NguoiDungPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NguoiDung"
    objects: {
      phieu_nhap_khos: Prisma.$PhieuNhapKhoPayload<ExtArgs>[]
      hoa_don_bans: Prisma.$HoaDonBanPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ten_dang_nhap: string
      mat_khau: string | null
      ho_ten: string | null
      vai_tro: $Enums.VaiTro
      ngay_tao: Date
      gioi_tinh: $Enums.isGender | null
      email: string | null
      so_dien_thoai: string | null
      ngay_cap_nhat: Date
      id_mxh: string | null
      loai_mxh: $Enums.loaiXh | null
    }, ExtArgs["result"]["nguoiDung"]>
    composites: {}
  }

  type NguoiDungGetPayload<S extends boolean | null | undefined | NguoiDungDefaultArgs> = $Result.GetResult<Prisma.$NguoiDungPayload, S>

  type NguoiDungCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NguoiDungFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NguoiDungCountAggregateInputType | true
    }

  export interface NguoiDungDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NguoiDung'], meta: { name: 'NguoiDung' } }
    /**
     * Find zero or one NguoiDung that matches the filter.
     * @param {NguoiDungFindUniqueArgs} args - Arguments to find a NguoiDung
     * @example
     * // Get one NguoiDung
     * const nguoiDung = await prisma.nguoiDung.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NguoiDungFindUniqueArgs>(args: SelectSubset<T, NguoiDungFindUniqueArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NguoiDung that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NguoiDungFindUniqueOrThrowArgs} args - Arguments to find a NguoiDung
     * @example
     * // Get one NguoiDung
     * const nguoiDung = await prisma.nguoiDung.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NguoiDungFindUniqueOrThrowArgs>(args: SelectSubset<T, NguoiDungFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NguoiDung that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NguoiDungFindFirstArgs} args - Arguments to find a NguoiDung
     * @example
     * // Get one NguoiDung
     * const nguoiDung = await prisma.nguoiDung.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NguoiDungFindFirstArgs>(args?: SelectSubset<T, NguoiDungFindFirstArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NguoiDung that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NguoiDungFindFirstOrThrowArgs} args - Arguments to find a NguoiDung
     * @example
     * // Get one NguoiDung
     * const nguoiDung = await prisma.nguoiDung.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NguoiDungFindFirstOrThrowArgs>(args?: SelectSubset<T, NguoiDungFindFirstOrThrowArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NguoiDungs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NguoiDungFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NguoiDungs
     * const nguoiDungs = await prisma.nguoiDung.findMany()
     * 
     * // Get first 10 NguoiDungs
     * const nguoiDungs = await prisma.nguoiDung.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const nguoiDungWithIdOnly = await prisma.nguoiDung.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NguoiDungFindManyArgs>(args?: SelectSubset<T, NguoiDungFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NguoiDung.
     * @param {NguoiDungCreateArgs} args - Arguments to create a NguoiDung.
     * @example
     * // Create one NguoiDung
     * const NguoiDung = await prisma.nguoiDung.create({
     *   data: {
     *     // ... data to create a NguoiDung
     *   }
     * })
     * 
     */
    create<T extends NguoiDungCreateArgs>(args: SelectSubset<T, NguoiDungCreateArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NguoiDungs.
     * @param {NguoiDungCreateManyArgs} args - Arguments to create many NguoiDungs.
     * @example
     * // Create many NguoiDungs
     * const nguoiDung = await prisma.nguoiDung.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NguoiDungCreateManyArgs>(args?: SelectSubset<T, NguoiDungCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a NguoiDung.
     * @param {NguoiDungDeleteArgs} args - Arguments to delete one NguoiDung.
     * @example
     * // Delete one NguoiDung
     * const NguoiDung = await prisma.nguoiDung.delete({
     *   where: {
     *     // ... filter to delete one NguoiDung
     *   }
     * })
     * 
     */
    delete<T extends NguoiDungDeleteArgs>(args: SelectSubset<T, NguoiDungDeleteArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NguoiDung.
     * @param {NguoiDungUpdateArgs} args - Arguments to update one NguoiDung.
     * @example
     * // Update one NguoiDung
     * const nguoiDung = await prisma.nguoiDung.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NguoiDungUpdateArgs>(args: SelectSubset<T, NguoiDungUpdateArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NguoiDungs.
     * @param {NguoiDungDeleteManyArgs} args - Arguments to filter NguoiDungs to delete.
     * @example
     * // Delete a few NguoiDungs
     * const { count } = await prisma.nguoiDung.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NguoiDungDeleteManyArgs>(args?: SelectSubset<T, NguoiDungDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NguoiDungs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NguoiDungUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NguoiDungs
     * const nguoiDung = await prisma.nguoiDung.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NguoiDungUpdateManyArgs>(args: SelectSubset<T, NguoiDungUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one NguoiDung.
     * @param {NguoiDungUpsertArgs} args - Arguments to update or create a NguoiDung.
     * @example
     * // Update or create a NguoiDung
     * const nguoiDung = await prisma.nguoiDung.upsert({
     *   create: {
     *     // ... data to create a NguoiDung
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NguoiDung we want to update
     *   }
     * })
     */
    upsert<T extends NguoiDungUpsertArgs>(args: SelectSubset<T, NguoiDungUpsertArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NguoiDungs that matches the filter.
     * @param {NguoiDungFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const nguoiDung = await prisma.nguoiDung.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: NguoiDungFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a NguoiDung.
     * @param {NguoiDungAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const nguoiDung = await prisma.nguoiDung.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: NguoiDungAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of NguoiDungs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NguoiDungCountArgs} args - Arguments to filter NguoiDungs to count.
     * @example
     * // Count the number of NguoiDungs
     * const count = await prisma.nguoiDung.count({
     *   where: {
     *     // ... the filter for the NguoiDungs we want to count
     *   }
     * })
    **/
    count<T extends NguoiDungCountArgs>(
      args?: Subset<T, NguoiDungCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NguoiDungCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NguoiDung.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NguoiDungAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NguoiDungAggregateArgs>(args: Subset<T, NguoiDungAggregateArgs>): Prisma.PrismaPromise<GetNguoiDungAggregateType<T>>

    /**
     * Group by NguoiDung.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NguoiDungGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NguoiDungGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NguoiDungGroupByArgs['orderBy'] }
        : { orderBy?: NguoiDungGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NguoiDungGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNguoiDungGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NguoiDung model
   */
  readonly fields: NguoiDungFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NguoiDung.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NguoiDungClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    phieu_nhap_khos<T extends NguoiDung$phieu_nhap_khosArgs<ExtArgs> = {}>(args?: Subset<T, NguoiDung$phieu_nhap_khosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    hoa_don_bans<T extends NguoiDung$hoa_don_bansArgs<ExtArgs> = {}>(args?: Subset<T, NguoiDung$hoa_don_bansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HoaDonBanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the NguoiDung model
   */
  interface NguoiDungFieldRefs {
    readonly id: FieldRef<"NguoiDung", 'String'>
    readonly ten_dang_nhap: FieldRef<"NguoiDung", 'String'>
    readonly mat_khau: FieldRef<"NguoiDung", 'String'>
    readonly ho_ten: FieldRef<"NguoiDung", 'String'>
    readonly vai_tro: FieldRef<"NguoiDung", 'VaiTro'>
    readonly ngay_tao: FieldRef<"NguoiDung", 'DateTime'>
    readonly gioi_tinh: FieldRef<"NguoiDung", 'isGender'>
    readonly email: FieldRef<"NguoiDung", 'String'>
    readonly so_dien_thoai: FieldRef<"NguoiDung", 'String'>
    readonly ngay_cap_nhat: FieldRef<"NguoiDung", 'DateTime'>
    readonly id_mxh: FieldRef<"NguoiDung", 'String'>
    readonly loai_mxh: FieldRef<"NguoiDung", 'loaiXh'>
  }
    

  // Custom InputTypes
  /**
   * NguoiDung findUnique
   */
  export type NguoiDungFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
    /**
     * Filter, which NguoiDung to fetch.
     */
    where: NguoiDungWhereUniqueInput
  }

  /**
   * NguoiDung findUniqueOrThrow
   */
  export type NguoiDungFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
    /**
     * Filter, which NguoiDung to fetch.
     */
    where: NguoiDungWhereUniqueInput
  }

  /**
   * NguoiDung findFirst
   */
  export type NguoiDungFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
    /**
     * Filter, which NguoiDung to fetch.
     */
    where?: NguoiDungWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NguoiDungs to fetch.
     */
    orderBy?: NguoiDungOrderByWithRelationInput | NguoiDungOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NguoiDungs.
     */
    cursor?: NguoiDungWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NguoiDungs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NguoiDungs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NguoiDungs.
     */
    distinct?: NguoiDungScalarFieldEnum | NguoiDungScalarFieldEnum[]
  }

  /**
   * NguoiDung findFirstOrThrow
   */
  export type NguoiDungFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
    /**
     * Filter, which NguoiDung to fetch.
     */
    where?: NguoiDungWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NguoiDungs to fetch.
     */
    orderBy?: NguoiDungOrderByWithRelationInput | NguoiDungOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NguoiDungs.
     */
    cursor?: NguoiDungWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NguoiDungs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NguoiDungs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NguoiDungs.
     */
    distinct?: NguoiDungScalarFieldEnum | NguoiDungScalarFieldEnum[]
  }

  /**
   * NguoiDung findMany
   */
  export type NguoiDungFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
    /**
     * Filter, which NguoiDungs to fetch.
     */
    where?: NguoiDungWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NguoiDungs to fetch.
     */
    orderBy?: NguoiDungOrderByWithRelationInput | NguoiDungOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NguoiDungs.
     */
    cursor?: NguoiDungWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NguoiDungs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NguoiDungs.
     */
    skip?: number
    distinct?: NguoiDungScalarFieldEnum | NguoiDungScalarFieldEnum[]
  }

  /**
   * NguoiDung create
   */
  export type NguoiDungCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
    /**
     * The data needed to create a NguoiDung.
     */
    data: XOR<NguoiDungCreateInput, NguoiDungUncheckedCreateInput>
  }

  /**
   * NguoiDung createMany
   */
  export type NguoiDungCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NguoiDungs.
     */
    data: NguoiDungCreateManyInput | NguoiDungCreateManyInput[]
  }

  /**
   * NguoiDung update
   */
  export type NguoiDungUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
    /**
     * The data needed to update a NguoiDung.
     */
    data: XOR<NguoiDungUpdateInput, NguoiDungUncheckedUpdateInput>
    /**
     * Choose, which NguoiDung to update.
     */
    where: NguoiDungWhereUniqueInput
  }

  /**
   * NguoiDung updateMany
   */
  export type NguoiDungUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NguoiDungs.
     */
    data: XOR<NguoiDungUpdateManyMutationInput, NguoiDungUncheckedUpdateManyInput>
    /**
     * Filter which NguoiDungs to update
     */
    where?: NguoiDungWhereInput
    /**
     * Limit how many NguoiDungs to update.
     */
    limit?: number
  }

  /**
   * NguoiDung upsert
   */
  export type NguoiDungUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
    /**
     * The filter to search for the NguoiDung to update in case it exists.
     */
    where: NguoiDungWhereUniqueInput
    /**
     * In case the NguoiDung found by the `where` argument doesn't exist, create a new NguoiDung with this data.
     */
    create: XOR<NguoiDungCreateInput, NguoiDungUncheckedCreateInput>
    /**
     * In case the NguoiDung was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NguoiDungUpdateInput, NguoiDungUncheckedUpdateInput>
  }

  /**
   * NguoiDung delete
   */
  export type NguoiDungDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
    /**
     * Filter which NguoiDung to delete.
     */
    where: NguoiDungWhereUniqueInput
  }

  /**
   * NguoiDung deleteMany
   */
  export type NguoiDungDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NguoiDungs to delete
     */
    where?: NguoiDungWhereInput
    /**
     * Limit how many NguoiDungs to delete.
     */
    limit?: number
  }

  /**
   * NguoiDung findRaw
   */
  export type NguoiDungFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * NguoiDung aggregateRaw
   */
  export type NguoiDungAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * NguoiDung.phieu_nhap_khos
   */
  export type NguoiDung$phieu_nhap_khosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    where?: PhieuNhapKhoWhereInput
    orderBy?: PhieuNhapKhoOrderByWithRelationInput | PhieuNhapKhoOrderByWithRelationInput[]
    cursor?: PhieuNhapKhoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PhieuNhapKhoScalarFieldEnum | PhieuNhapKhoScalarFieldEnum[]
  }

  /**
   * NguoiDung.hoa_don_bans
   */
  export type NguoiDung$hoa_don_bansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HoaDonBan
     */
    select?: HoaDonBanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HoaDonBan
     */
    omit?: HoaDonBanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HoaDonBanInclude<ExtArgs> | null
    where?: HoaDonBanWhereInput
    orderBy?: HoaDonBanOrderByWithRelationInput | HoaDonBanOrderByWithRelationInput[]
    cursor?: HoaDonBanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HoaDonBanScalarFieldEnum | HoaDonBanScalarFieldEnum[]
  }

  /**
   * NguoiDung without action
   */
  export type NguoiDungDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NguoiDung
     */
    select?: NguoiDungSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NguoiDung
     */
    omit?: NguoiDungOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NguoiDungInclude<ExtArgs> | null
  }


  /**
   * Model NhaCungCap
   */

  export type AggregateNhaCungCap = {
    _count: NhaCungCapCountAggregateOutputType | null
    _avg: NhaCungCapAvgAggregateOutputType | null
    _sum: NhaCungCapSumAggregateOutputType | null
    _min: NhaCungCapMinAggregateOutputType | null
    _max: NhaCungCapMaxAggregateOutputType | null
  }

  export type NhaCungCapAvgAggregateOutputType = {
    tien_no: number | null
  }

  export type NhaCungCapSumAggregateOutputType = {
    tien_no: number | null
  }

  export type NhaCungCapMinAggregateOutputType = {
    id: string | null
    ten_nha_cung_cap: string | null
    so_dien_thoai: string | null
    dia_chi: string | null
    tien_no: number | null
  }

  export type NhaCungCapMaxAggregateOutputType = {
    id: string | null
    ten_nha_cung_cap: string | null
    so_dien_thoai: string | null
    dia_chi: string | null
    tien_no: number | null
  }

  export type NhaCungCapCountAggregateOutputType = {
    id: number
    ten_nha_cung_cap: number
    so_dien_thoai: number
    dia_chi: number
    tien_no: number
    _all: number
  }


  export type NhaCungCapAvgAggregateInputType = {
    tien_no?: true
  }

  export type NhaCungCapSumAggregateInputType = {
    tien_no?: true
  }

  export type NhaCungCapMinAggregateInputType = {
    id?: true
    ten_nha_cung_cap?: true
    so_dien_thoai?: true
    dia_chi?: true
    tien_no?: true
  }

  export type NhaCungCapMaxAggregateInputType = {
    id?: true
    ten_nha_cung_cap?: true
    so_dien_thoai?: true
    dia_chi?: true
    tien_no?: true
  }

  export type NhaCungCapCountAggregateInputType = {
    id?: true
    ten_nha_cung_cap?: true
    so_dien_thoai?: true
    dia_chi?: true
    tien_no?: true
    _all?: true
  }

  export type NhaCungCapAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NhaCungCap to aggregate.
     */
    where?: NhaCungCapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NhaCungCaps to fetch.
     */
    orderBy?: NhaCungCapOrderByWithRelationInput | NhaCungCapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NhaCungCapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NhaCungCaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NhaCungCaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NhaCungCaps
    **/
    _count?: true | NhaCungCapCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NhaCungCapAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NhaCungCapSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NhaCungCapMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NhaCungCapMaxAggregateInputType
  }

  export type GetNhaCungCapAggregateType<T extends NhaCungCapAggregateArgs> = {
        [P in keyof T & keyof AggregateNhaCungCap]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNhaCungCap[P]>
      : GetScalarType<T[P], AggregateNhaCungCap[P]>
  }




  export type NhaCungCapGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NhaCungCapWhereInput
    orderBy?: NhaCungCapOrderByWithAggregationInput | NhaCungCapOrderByWithAggregationInput[]
    by: NhaCungCapScalarFieldEnum[] | NhaCungCapScalarFieldEnum
    having?: NhaCungCapScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NhaCungCapCountAggregateInputType | true
    _avg?: NhaCungCapAvgAggregateInputType
    _sum?: NhaCungCapSumAggregateInputType
    _min?: NhaCungCapMinAggregateInputType
    _max?: NhaCungCapMaxAggregateInputType
  }

  export type NhaCungCapGroupByOutputType = {
    id: string
    ten_nha_cung_cap: string
    so_dien_thoai: string
    dia_chi: string
    tien_no: number
    _count: NhaCungCapCountAggregateOutputType | null
    _avg: NhaCungCapAvgAggregateOutputType | null
    _sum: NhaCungCapSumAggregateOutputType | null
    _min: NhaCungCapMinAggregateOutputType | null
    _max: NhaCungCapMaxAggregateOutputType | null
  }

  type GetNhaCungCapGroupByPayload<T extends NhaCungCapGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NhaCungCapGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NhaCungCapGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NhaCungCapGroupByOutputType[P]>
            : GetScalarType<T[P], NhaCungCapGroupByOutputType[P]>
        }
      >
    >


  export type NhaCungCapSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ten_nha_cung_cap?: boolean
    so_dien_thoai?: boolean
    dia_chi?: boolean
    tien_no?: boolean
    san_phams?: boolean | NhaCungCap$san_phamsArgs<ExtArgs>
    phieu_nhap_khos?: boolean | NhaCungCap$phieu_nhap_khosArgs<ExtArgs>
    _count?: boolean | NhaCungCapCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["nhaCungCap"]>



  export type NhaCungCapSelectScalar = {
    id?: boolean
    ten_nha_cung_cap?: boolean
    so_dien_thoai?: boolean
    dia_chi?: boolean
    tien_no?: boolean
  }

  export type NhaCungCapOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "ten_nha_cung_cap" | "so_dien_thoai" | "dia_chi" | "tien_no", ExtArgs["result"]["nhaCungCap"]>
  export type NhaCungCapInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    san_phams?: boolean | NhaCungCap$san_phamsArgs<ExtArgs>
    phieu_nhap_khos?: boolean | NhaCungCap$phieu_nhap_khosArgs<ExtArgs>
    _count?: boolean | NhaCungCapCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $NhaCungCapPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NhaCungCap"
    objects: {
      san_phams: Prisma.$SanPhamPayload<ExtArgs>[]
      phieu_nhap_khos: Prisma.$PhieuNhapKhoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ten_nha_cung_cap: string
      so_dien_thoai: string
      dia_chi: string
      tien_no: number
    }, ExtArgs["result"]["nhaCungCap"]>
    composites: {}
  }

  type NhaCungCapGetPayload<S extends boolean | null | undefined | NhaCungCapDefaultArgs> = $Result.GetResult<Prisma.$NhaCungCapPayload, S>

  type NhaCungCapCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NhaCungCapFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NhaCungCapCountAggregateInputType | true
    }

  export interface NhaCungCapDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NhaCungCap'], meta: { name: 'NhaCungCap' } }
    /**
     * Find zero or one NhaCungCap that matches the filter.
     * @param {NhaCungCapFindUniqueArgs} args - Arguments to find a NhaCungCap
     * @example
     * // Get one NhaCungCap
     * const nhaCungCap = await prisma.nhaCungCap.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NhaCungCapFindUniqueArgs>(args: SelectSubset<T, NhaCungCapFindUniqueArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NhaCungCap that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NhaCungCapFindUniqueOrThrowArgs} args - Arguments to find a NhaCungCap
     * @example
     * // Get one NhaCungCap
     * const nhaCungCap = await prisma.nhaCungCap.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NhaCungCapFindUniqueOrThrowArgs>(args: SelectSubset<T, NhaCungCapFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NhaCungCap that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NhaCungCapFindFirstArgs} args - Arguments to find a NhaCungCap
     * @example
     * // Get one NhaCungCap
     * const nhaCungCap = await prisma.nhaCungCap.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NhaCungCapFindFirstArgs>(args?: SelectSubset<T, NhaCungCapFindFirstArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NhaCungCap that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NhaCungCapFindFirstOrThrowArgs} args - Arguments to find a NhaCungCap
     * @example
     * // Get one NhaCungCap
     * const nhaCungCap = await prisma.nhaCungCap.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NhaCungCapFindFirstOrThrowArgs>(args?: SelectSubset<T, NhaCungCapFindFirstOrThrowArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NhaCungCaps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NhaCungCapFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NhaCungCaps
     * const nhaCungCaps = await prisma.nhaCungCap.findMany()
     * 
     * // Get first 10 NhaCungCaps
     * const nhaCungCaps = await prisma.nhaCungCap.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const nhaCungCapWithIdOnly = await prisma.nhaCungCap.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NhaCungCapFindManyArgs>(args?: SelectSubset<T, NhaCungCapFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NhaCungCap.
     * @param {NhaCungCapCreateArgs} args - Arguments to create a NhaCungCap.
     * @example
     * // Create one NhaCungCap
     * const NhaCungCap = await prisma.nhaCungCap.create({
     *   data: {
     *     // ... data to create a NhaCungCap
     *   }
     * })
     * 
     */
    create<T extends NhaCungCapCreateArgs>(args: SelectSubset<T, NhaCungCapCreateArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NhaCungCaps.
     * @param {NhaCungCapCreateManyArgs} args - Arguments to create many NhaCungCaps.
     * @example
     * // Create many NhaCungCaps
     * const nhaCungCap = await prisma.nhaCungCap.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NhaCungCapCreateManyArgs>(args?: SelectSubset<T, NhaCungCapCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a NhaCungCap.
     * @param {NhaCungCapDeleteArgs} args - Arguments to delete one NhaCungCap.
     * @example
     * // Delete one NhaCungCap
     * const NhaCungCap = await prisma.nhaCungCap.delete({
     *   where: {
     *     // ... filter to delete one NhaCungCap
     *   }
     * })
     * 
     */
    delete<T extends NhaCungCapDeleteArgs>(args: SelectSubset<T, NhaCungCapDeleteArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NhaCungCap.
     * @param {NhaCungCapUpdateArgs} args - Arguments to update one NhaCungCap.
     * @example
     * // Update one NhaCungCap
     * const nhaCungCap = await prisma.nhaCungCap.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NhaCungCapUpdateArgs>(args: SelectSubset<T, NhaCungCapUpdateArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NhaCungCaps.
     * @param {NhaCungCapDeleteManyArgs} args - Arguments to filter NhaCungCaps to delete.
     * @example
     * // Delete a few NhaCungCaps
     * const { count } = await prisma.nhaCungCap.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NhaCungCapDeleteManyArgs>(args?: SelectSubset<T, NhaCungCapDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NhaCungCaps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NhaCungCapUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NhaCungCaps
     * const nhaCungCap = await prisma.nhaCungCap.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NhaCungCapUpdateManyArgs>(args: SelectSubset<T, NhaCungCapUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one NhaCungCap.
     * @param {NhaCungCapUpsertArgs} args - Arguments to update or create a NhaCungCap.
     * @example
     * // Update or create a NhaCungCap
     * const nhaCungCap = await prisma.nhaCungCap.upsert({
     *   create: {
     *     // ... data to create a NhaCungCap
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NhaCungCap we want to update
     *   }
     * })
     */
    upsert<T extends NhaCungCapUpsertArgs>(args: SelectSubset<T, NhaCungCapUpsertArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NhaCungCaps that matches the filter.
     * @param {NhaCungCapFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const nhaCungCap = await prisma.nhaCungCap.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: NhaCungCapFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a NhaCungCap.
     * @param {NhaCungCapAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const nhaCungCap = await prisma.nhaCungCap.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: NhaCungCapAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of NhaCungCaps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NhaCungCapCountArgs} args - Arguments to filter NhaCungCaps to count.
     * @example
     * // Count the number of NhaCungCaps
     * const count = await prisma.nhaCungCap.count({
     *   where: {
     *     // ... the filter for the NhaCungCaps we want to count
     *   }
     * })
    **/
    count<T extends NhaCungCapCountArgs>(
      args?: Subset<T, NhaCungCapCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NhaCungCapCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NhaCungCap.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NhaCungCapAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NhaCungCapAggregateArgs>(args: Subset<T, NhaCungCapAggregateArgs>): Prisma.PrismaPromise<GetNhaCungCapAggregateType<T>>

    /**
     * Group by NhaCungCap.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NhaCungCapGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NhaCungCapGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NhaCungCapGroupByArgs['orderBy'] }
        : { orderBy?: NhaCungCapGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NhaCungCapGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNhaCungCapGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NhaCungCap model
   */
  readonly fields: NhaCungCapFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NhaCungCap.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NhaCungCapClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    san_phams<T extends NhaCungCap$san_phamsArgs<ExtArgs> = {}>(args?: Subset<T, NhaCungCap$san_phamsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    phieu_nhap_khos<T extends NhaCungCap$phieu_nhap_khosArgs<ExtArgs> = {}>(args?: Subset<T, NhaCungCap$phieu_nhap_khosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the NhaCungCap model
   */
  interface NhaCungCapFieldRefs {
    readonly id: FieldRef<"NhaCungCap", 'String'>
    readonly ten_nha_cung_cap: FieldRef<"NhaCungCap", 'String'>
    readonly so_dien_thoai: FieldRef<"NhaCungCap", 'String'>
    readonly dia_chi: FieldRef<"NhaCungCap", 'String'>
    readonly tien_no: FieldRef<"NhaCungCap", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * NhaCungCap findUnique
   */
  export type NhaCungCapFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    /**
     * Filter, which NhaCungCap to fetch.
     */
    where: NhaCungCapWhereUniqueInput
  }

  /**
   * NhaCungCap findUniqueOrThrow
   */
  export type NhaCungCapFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    /**
     * Filter, which NhaCungCap to fetch.
     */
    where: NhaCungCapWhereUniqueInput
  }

  /**
   * NhaCungCap findFirst
   */
  export type NhaCungCapFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    /**
     * Filter, which NhaCungCap to fetch.
     */
    where?: NhaCungCapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NhaCungCaps to fetch.
     */
    orderBy?: NhaCungCapOrderByWithRelationInput | NhaCungCapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NhaCungCaps.
     */
    cursor?: NhaCungCapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NhaCungCaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NhaCungCaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NhaCungCaps.
     */
    distinct?: NhaCungCapScalarFieldEnum | NhaCungCapScalarFieldEnum[]
  }

  /**
   * NhaCungCap findFirstOrThrow
   */
  export type NhaCungCapFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    /**
     * Filter, which NhaCungCap to fetch.
     */
    where?: NhaCungCapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NhaCungCaps to fetch.
     */
    orderBy?: NhaCungCapOrderByWithRelationInput | NhaCungCapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NhaCungCaps.
     */
    cursor?: NhaCungCapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NhaCungCaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NhaCungCaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NhaCungCaps.
     */
    distinct?: NhaCungCapScalarFieldEnum | NhaCungCapScalarFieldEnum[]
  }

  /**
   * NhaCungCap findMany
   */
  export type NhaCungCapFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    /**
     * Filter, which NhaCungCaps to fetch.
     */
    where?: NhaCungCapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NhaCungCaps to fetch.
     */
    orderBy?: NhaCungCapOrderByWithRelationInput | NhaCungCapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NhaCungCaps.
     */
    cursor?: NhaCungCapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NhaCungCaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NhaCungCaps.
     */
    skip?: number
    distinct?: NhaCungCapScalarFieldEnum | NhaCungCapScalarFieldEnum[]
  }

  /**
   * NhaCungCap create
   */
  export type NhaCungCapCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    /**
     * The data needed to create a NhaCungCap.
     */
    data: XOR<NhaCungCapCreateInput, NhaCungCapUncheckedCreateInput>
  }

  /**
   * NhaCungCap createMany
   */
  export type NhaCungCapCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NhaCungCaps.
     */
    data: NhaCungCapCreateManyInput | NhaCungCapCreateManyInput[]
  }

  /**
   * NhaCungCap update
   */
  export type NhaCungCapUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    /**
     * The data needed to update a NhaCungCap.
     */
    data: XOR<NhaCungCapUpdateInput, NhaCungCapUncheckedUpdateInput>
    /**
     * Choose, which NhaCungCap to update.
     */
    where: NhaCungCapWhereUniqueInput
  }

  /**
   * NhaCungCap updateMany
   */
  export type NhaCungCapUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NhaCungCaps.
     */
    data: XOR<NhaCungCapUpdateManyMutationInput, NhaCungCapUncheckedUpdateManyInput>
    /**
     * Filter which NhaCungCaps to update
     */
    where?: NhaCungCapWhereInput
    /**
     * Limit how many NhaCungCaps to update.
     */
    limit?: number
  }

  /**
   * NhaCungCap upsert
   */
  export type NhaCungCapUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    /**
     * The filter to search for the NhaCungCap to update in case it exists.
     */
    where: NhaCungCapWhereUniqueInput
    /**
     * In case the NhaCungCap found by the `where` argument doesn't exist, create a new NhaCungCap with this data.
     */
    create: XOR<NhaCungCapCreateInput, NhaCungCapUncheckedCreateInput>
    /**
     * In case the NhaCungCap was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NhaCungCapUpdateInput, NhaCungCapUncheckedUpdateInput>
  }

  /**
   * NhaCungCap delete
   */
  export type NhaCungCapDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    /**
     * Filter which NhaCungCap to delete.
     */
    where: NhaCungCapWhereUniqueInput
  }

  /**
   * NhaCungCap deleteMany
   */
  export type NhaCungCapDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NhaCungCaps to delete
     */
    where?: NhaCungCapWhereInput
    /**
     * Limit how many NhaCungCaps to delete.
     */
    limit?: number
  }

  /**
   * NhaCungCap findRaw
   */
  export type NhaCungCapFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * NhaCungCap aggregateRaw
   */
  export type NhaCungCapAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * NhaCungCap.san_phams
   */
  export type NhaCungCap$san_phamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    where?: SanPhamWhereInput
    orderBy?: SanPhamOrderByWithRelationInput | SanPhamOrderByWithRelationInput[]
    cursor?: SanPhamWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SanPhamScalarFieldEnum | SanPhamScalarFieldEnum[]
  }

  /**
   * NhaCungCap.phieu_nhap_khos
   */
  export type NhaCungCap$phieu_nhap_khosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    where?: PhieuNhapKhoWhereInput
    orderBy?: PhieuNhapKhoOrderByWithRelationInput | PhieuNhapKhoOrderByWithRelationInput[]
    cursor?: PhieuNhapKhoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PhieuNhapKhoScalarFieldEnum | PhieuNhapKhoScalarFieldEnum[]
  }

  /**
   * NhaCungCap without action
   */
  export type NhaCungCapDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
  }


  /**
   * Model PhieuNhapKho
   */

  export type AggregatePhieuNhapKho = {
    _count: PhieuNhapKhoCountAggregateOutputType | null
    _avg: PhieuNhapKhoAvgAggregateOutputType | null
    _sum: PhieuNhapKhoSumAggregateOutputType | null
    _min: PhieuNhapKhoMinAggregateOutputType | null
    _max: PhieuNhapKhoMaxAggregateOutputType | null
  }

  export type PhieuNhapKhoAvgAggregateOutputType = {
    tong_tien: number | null
    tien_da_tra: number | null
  }

  export type PhieuNhapKhoSumAggregateOutputType = {
    tong_tien: number | null
    tien_da_tra: number | null
  }

  export type PhieuNhapKhoMinAggregateOutputType = {
    id: string | null
    id_nha_cung_cap: string | null
    id_nguoi_dung: string | null
    tong_tien: number | null
    tien_da_tra: number | null
    trang_thai: string | null
    ngay_tao: Date | null
  }

  export type PhieuNhapKhoMaxAggregateOutputType = {
    id: string | null
    id_nha_cung_cap: string | null
    id_nguoi_dung: string | null
    tong_tien: number | null
    tien_da_tra: number | null
    trang_thai: string | null
    ngay_tao: Date | null
  }

  export type PhieuNhapKhoCountAggregateOutputType = {
    id: number
    id_nha_cung_cap: number
    id_nguoi_dung: number
    tong_tien: number
    tien_da_tra: number
    trang_thai: number
    ngay_tao: number
    _all: number
  }


  export type PhieuNhapKhoAvgAggregateInputType = {
    tong_tien?: true
    tien_da_tra?: true
  }

  export type PhieuNhapKhoSumAggregateInputType = {
    tong_tien?: true
    tien_da_tra?: true
  }

  export type PhieuNhapKhoMinAggregateInputType = {
    id?: true
    id_nha_cung_cap?: true
    id_nguoi_dung?: true
    tong_tien?: true
    tien_da_tra?: true
    trang_thai?: true
    ngay_tao?: true
  }

  export type PhieuNhapKhoMaxAggregateInputType = {
    id?: true
    id_nha_cung_cap?: true
    id_nguoi_dung?: true
    tong_tien?: true
    tien_da_tra?: true
    trang_thai?: true
    ngay_tao?: true
  }

  export type PhieuNhapKhoCountAggregateInputType = {
    id?: true
    id_nha_cung_cap?: true
    id_nguoi_dung?: true
    tong_tien?: true
    tien_da_tra?: true
    trang_thai?: true
    ngay_tao?: true
    _all?: true
  }

  export type PhieuNhapKhoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PhieuNhapKho to aggregate.
     */
    where?: PhieuNhapKhoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PhieuNhapKhos to fetch.
     */
    orderBy?: PhieuNhapKhoOrderByWithRelationInput | PhieuNhapKhoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PhieuNhapKhoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PhieuNhapKhos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PhieuNhapKhos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PhieuNhapKhos
    **/
    _count?: true | PhieuNhapKhoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PhieuNhapKhoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PhieuNhapKhoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PhieuNhapKhoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PhieuNhapKhoMaxAggregateInputType
  }

  export type GetPhieuNhapKhoAggregateType<T extends PhieuNhapKhoAggregateArgs> = {
        [P in keyof T & keyof AggregatePhieuNhapKho]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePhieuNhapKho[P]>
      : GetScalarType<T[P], AggregatePhieuNhapKho[P]>
  }




  export type PhieuNhapKhoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PhieuNhapKhoWhereInput
    orderBy?: PhieuNhapKhoOrderByWithAggregationInput | PhieuNhapKhoOrderByWithAggregationInput[]
    by: PhieuNhapKhoScalarFieldEnum[] | PhieuNhapKhoScalarFieldEnum
    having?: PhieuNhapKhoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PhieuNhapKhoCountAggregateInputType | true
    _avg?: PhieuNhapKhoAvgAggregateInputType
    _sum?: PhieuNhapKhoSumAggregateInputType
    _min?: PhieuNhapKhoMinAggregateInputType
    _max?: PhieuNhapKhoMaxAggregateInputType
  }

  export type PhieuNhapKhoGroupByOutputType = {
    id: string
    id_nha_cung_cap: string
    id_nguoi_dung: string
    tong_tien: number
    tien_da_tra: number
    trang_thai: string
    ngay_tao: Date
    _count: PhieuNhapKhoCountAggregateOutputType | null
    _avg: PhieuNhapKhoAvgAggregateOutputType | null
    _sum: PhieuNhapKhoSumAggregateOutputType | null
    _min: PhieuNhapKhoMinAggregateOutputType | null
    _max: PhieuNhapKhoMaxAggregateOutputType | null
  }

  type GetPhieuNhapKhoGroupByPayload<T extends PhieuNhapKhoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PhieuNhapKhoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PhieuNhapKhoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PhieuNhapKhoGroupByOutputType[P]>
            : GetScalarType<T[P], PhieuNhapKhoGroupByOutputType[P]>
        }
      >
    >


  export type PhieuNhapKhoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_nha_cung_cap?: boolean
    id_nguoi_dung?: boolean
    tong_tien?: boolean
    tien_da_tra?: boolean
    trang_thai?: boolean
    ngay_tao?: boolean
    nha_cung_cap?: boolean | NhaCungCapDefaultArgs<ExtArgs>
    nguoi_dung?: boolean | NguoiDungDefaultArgs<ExtArgs>
    chi_tiet_phieu_nhaps?: boolean | PhieuNhapKho$chi_tiet_phieu_nhapsArgs<ExtArgs>
    _count?: boolean | PhieuNhapKhoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["phieuNhapKho"]>



  export type PhieuNhapKhoSelectScalar = {
    id?: boolean
    id_nha_cung_cap?: boolean
    id_nguoi_dung?: boolean
    tong_tien?: boolean
    tien_da_tra?: boolean
    trang_thai?: boolean
    ngay_tao?: boolean
  }

  export type PhieuNhapKhoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "id_nha_cung_cap" | "id_nguoi_dung" | "tong_tien" | "tien_da_tra" | "trang_thai" | "ngay_tao", ExtArgs["result"]["phieuNhapKho"]>
  export type PhieuNhapKhoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    nha_cung_cap?: boolean | NhaCungCapDefaultArgs<ExtArgs>
    nguoi_dung?: boolean | NguoiDungDefaultArgs<ExtArgs>
    chi_tiet_phieu_nhaps?: boolean | PhieuNhapKho$chi_tiet_phieu_nhapsArgs<ExtArgs>
    _count?: boolean | PhieuNhapKhoCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $PhieuNhapKhoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PhieuNhapKho"
    objects: {
      nha_cung_cap: Prisma.$NhaCungCapPayload<ExtArgs>
      nguoi_dung: Prisma.$NguoiDungPayload<ExtArgs>
      chi_tiet_phieu_nhaps: Prisma.$ChiTietPhieuNhapPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      id_nha_cung_cap: string
      id_nguoi_dung: string
      tong_tien: number
      tien_da_tra: number
      trang_thai: string
      ngay_tao: Date
    }, ExtArgs["result"]["phieuNhapKho"]>
    composites: {}
  }

  type PhieuNhapKhoGetPayload<S extends boolean | null | undefined | PhieuNhapKhoDefaultArgs> = $Result.GetResult<Prisma.$PhieuNhapKhoPayload, S>

  type PhieuNhapKhoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PhieuNhapKhoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PhieuNhapKhoCountAggregateInputType | true
    }

  export interface PhieuNhapKhoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PhieuNhapKho'], meta: { name: 'PhieuNhapKho' } }
    /**
     * Find zero or one PhieuNhapKho that matches the filter.
     * @param {PhieuNhapKhoFindUniqueArgs} args - Arguments to find a PhieuNhapKho
     * @example
     * // Get one PhieuNhapKho
     * const phieuNhapKho = await prisma.phieuNhapKho.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PhieuNhapKhoFindUniqueArgs>(args: SelectSubset<T, PhieuNhapKhoFindUniqueArgs<ExtArgs>>): Prisma__PhieuNhapKhoClient<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PhieuNhapKho that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PhieuNhapKhoFindUniqueOrThrowArgs} args - Arguments to find a PhieuNhapKho
     * @example
     * // Get one PhieuNhapKho
     * const phieuNhapKho = await prisma.phieuNhapKho.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PhieuNhapKhoFindUniqueOrThrowArgs>(args: SelectSubset<T, PhieuNhapKhoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PhieuNhapKhoClient<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PhieuNhapKho that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhieuNhapKhoFindFirstArgs} args - Arguments to find a PhieuNhapKho
     * @example
     * // Get one PhieuNhapKho
     * const phieuNhapKho = await prisma.phieuNhapKho.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PhieuNhapKhoFindFirstArgs>(args?: SelectSubset<T, PhieuNhapKhoFindFirstArgs<ExtArgs>>): Prisma__PhieuNhapKhoClient<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PhieuNhapKho that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhieuNhapKhoFindFirstOrThrowArgs} args - Arguments to find a PhieuNhapKho
     * @example
     * // Get one PhieuNhapKho
     * const phieuNhapKho = await prisma.phieuNhapKho.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PhieuNhapKhoFindFirstOrThrowArgs>(args?: SelectSubset<T, PhieuNhapKhoFindFirstOrThrowArgs<ExtArgs>>): Prisma__PhieuNhapKhoClient<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PhieuNhapKhos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhieuNhapKhoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PhieuNhapKhos
     * const phieuNhapKhos = await prisma.phieuNhapKho.findMany()
     * 
     * // Get first 10 PhieuNhapKhos
     * const phieuNhapKhos = await prisma.phieuNhapKho.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const phieuNhapKhoWithIdOnly = await prisma.phieuNhapKho.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PhieuNhapKhoFindManyArgs>(args?: SelectSubset<T, PhieuNhapKhoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PhieuNhapKho.
     * @param {PhieuNhapKhoCreateArgs} args - Arguments to create a PhieuNhapKho.
     * @example
     * // Create one PhieuNhapKho
     * const PhieuNhapKho = await prisma.phieuNhapKho.create({
     *   data: {
     *     // ... data to create a PhieuNhapKho
     *   }
     * })
     * 
     */
    create<T extends PhieuNhapKhoCreateArgs>(args: SelectSubset<T, PhieuNhapKhoCreateArgs<ExtArgs>>): Prisma__PhieuNhapKhoClient<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PhieuNhapKhos.
     * @param {PhieuNhapKhoCreateManyArgs} args - Arguments to create many PhieuNhapKhos.
     * @example
     * // Create many PhieuNhapKhos
     * const phieuNhapKho = await prisma.phieuNhapKho.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PhieuNhapKhoCreateManyArgs>(args?: SelectSubset<T, PhieuNhapKhoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a PhieuNhapKho.
     * @param {PhieuNhapKhoDeleteArgs} args - Arguments to delete one PhieuNhapKho.
     * @example
     * // Delete one PhieuNhapKho
     * const PhieuNhapKho = await prisma.phieuNhapKho.delete({
     *   where: {
     *     // ... filter to delete one PhieuNhapKho
     *   }
     * })
     * 
     */
    delete<T extends PhieuNhapKhoDeleteArgs>(args: SelectSubset<T, PhieuNhapKhoDeleteArgs<ExtArgs>>): Prisma__PhieuNhapKhoClient<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PhieuNhapKho.
     * @param {PhieuNhapKhoUpdateArgs} args - Arguments to update one PhieuNhapKho.
     * @example
     * // Update one PhieuNhapKho
     * const phieuNhapKho = await prisma.phieuNhapKho.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PhieuNhapKhoUpdateArgs>(args: SelectSubset<T, PhieuNhapKhoUpdateArgs<ExtArgs>>): Prisma__PhieuNhapKhoClient<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PhieuNhapKhos.
     * @param {PhieuNhapKhoDeleteManyArgs} args - Arguments to filter PhieuNhapKhos to delete.
     * @example
     * // Delete a few PhieuNhapKhos
     * const { count } = await prisma.phieuNhapKho.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PhieuNhapKhoDeleteManyArgs>(args?: SelectSubset<T, PhieuNhapKhoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PhieuNhapKhos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhieuNhapKhoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PhieuNhapKhos
     * const phieuNhapKho = await prisma.phieuNhapKho.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PhieuNhapKhoUpdateManyArgs>(args: SelectSubset<T, PhieuNhapKhoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PhieuNhapKho.
     * @param {PhieuNhapKhoUpsertArgs} args - Arguments to update or create a PhieuNhapKho.
     * @example
     * // Update or create a PhieuNhapKho
     * const phieuNhapKho = await prisma.phieuNhapKho.upsert({
     *   create: {
     *     // ... data to create a PhieuNhapKho
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PhieuNhapKho we want to update
     *   }
     * })
     */
    upsert<T extends PhieuNhapKhoUpsertArgs>(args: SelectSubset<T, PhieuNhapKhoUpsertArgs<ExtArgs>>): Prisma__PhieuNhapKhoClient<$Result.GetResult<Prisma.$PhieuNhapKhoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PhieuNhapKhos that matches the filter.
     * @param {PhieuNhapKhoFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const phieuNhapKho = await prisma.phieuNhapKho.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: PhieuNhapKhoFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a PhieuNhapKho.
     * @param {PhieuNhapKhoAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const phieuNhapKho = await prisma.phieuNhapKho.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: PhieuNhapKhoAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of PhieuNhapKhos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhieuNhapKhoCountArgs} args - Arguments to filter PhieuNhapKhos to count.
     * @example
     * // Count the number of PhieuNhapKhos
     * const count = await prisma.phieuNhapKho.count({
     *   where: {
     *     // ... the filter for the PhieuNhapKhos we want to count
     *   }
     * })
    **/
    count<T extends PhieuNhapKhoCountArgs>(
      args?: Subset<T, PhieuNhapKhoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PhieuNhapKhoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PhieuNhapKho.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhieuNhapKhoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PhieuNhapKhoAggregateArgs>(args: Subset<T, PhieuNhapKhoAggregateArgs>): Prisma.PrismaPromise<GetPhieuNhapKhoAggregateType<T>>

    /**
     * Group by PhieuNhapKho.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhieuNhapKhoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PhieuNhapKhoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PhieuNhapKhoGroupByArgs['orderBy'] }
        : { orderBy?: PhieuNhapKhoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PhieuNhapKhoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPhieuNhapKhoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PhieuNhapKho model
   */
  readonly fields: PhieuNhapKhoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PhieuNhapKho.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PhieuNhapKhoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    nha_cung_cap<T extends NhaCungCapDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NhaCungCapDefaultArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    nguoi_dung<T extends NguoiDungDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NguoiDungDefaultArgs<ExtArgs>>): Prisma__NguoiDungClient<$Result.GetResult<Prisma.$NguoiDungPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    chi_tiet_phieu_nhaps<T extends PhieuNhapKho$chi_tiet_phieu_nhapsArgs<ExtArgs> = {}>(args?: Subset<T, PhieuNhapKho$chi_tiet_phieu_nhapsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PhieuNhapKho model
   */
  interface PhieuNhapKhoFieldRefs {
    readonly id: FieldRef<"PhieuNhapKho", 'String'>
    readonly id_nha_cung_cap: FieldRef<"PhieuNhapKho", 'String'>
    readonly id_nguoi_dung: FieldRef<"PhieuNhapKho", 'String'>
    readonly tong_tien: FieldRef<"PhieuNhapKho", 'Float'>
    readonly tien_da_tra: FieldRef<"PhieuNhapKho", 'Float'>
    readonly trang_thai: FieldRef<"PhieuNhapKho", 'String'>
    readonly ngay_tao: FieldRef<"PhieuNhapKho", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PhieuNhapKho findUnique
   */
  export type PhieuNhapKhoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    /**
     * Filter, which PhieuNhapKho to fetch.
     */
    where: PhieuNhapKhoWhereUniqueInput
  }

  /**
   * PhieuNhapKho findUniqueOrThrow
   */
  export type PhieuNhapKhoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    /**
     * Filter, which PhieuNhapKho to fetch.
     */
    where: PhieuNhapKhoWhereUniqueInput
  }

  /**
   * PhieuNhapKho findFirst
   */
  export type PhieuNhapKhoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    /**
     * Filter, which PhieuNhapKho to fetch.
     */
    where?: PhieuNhapKhoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PhieuNhapKhos to fetch.
     */
    orderBy?: PhieuNhapKhoOrderByWithRelationInput | PhieuNhapKhoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PhieuNhapKhos.
     */
    cursor?: PhieuNhapKhoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PhieuNhapKhos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PhieuNhapKhos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PhieuNhapKhos.
     */
    distinct?: PhieuNhapKhoScalarFieldEnum | PhieuNhapKhoScalarFieldEnum[]
  }

  /**
   * PhieuNhapKho findFirstOrThrow
   */
  export type PhieuNhapKhoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    /**
     * Filter, which PhieuNhapKho to fetch.
     */
    where?: PhieuNhapKhoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PhieuNhapKhos to fetch.
     */
    orderBy?: PhieuNhapKhoOrderByWithRelationInput | PhieuNhapKhoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PhieuNhapKhos.
     */
    cursor?: PhieuNhapKhoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PhieuNhapKhos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PhieuNhapKhos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PhieuNhapKhos.
     */
    distinct?: PhieuNhapKhoScalarFieldEnum | PhieuNhapKhoScalarFieldEnum[]
  }

  /**
   * PhieuNhapKho findMany
   */
  export type PhieuNhapKhoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    /**
     * Filter, which PhieuNhapKhos to fetch.
     */
    where?: PhieuNhapKhoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PhieuNhapKhos to fetch.
     */
    orderBy?: PhieuNhapKhoOrderByWithRelationInput | PhieuNhapKhoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PhieuNhapKhos.
     */
    cursor?: PhieuNhapKhoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PhieuNhapKhos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PhieuNhapKhos.
     */
    skip?: number
    distinct?: PhieuNhapKhoScalarFieldEnum | PhieuNhapKhoScalarFieldEnum[]
  }

  /**
   * PhieuNhapKho create
   */
  export type PhieuNhapKhoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    /**
     * The data needed to create a PhieuNhapKho.
     */
    data: XOR<PhieuNhapKhoCreateInput, PhieuNhapKhoUncheckedCreateInput>
  }

  /**
   * PhieuNhapKho createMany
   */
  export type PhieuNhapKhoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PhieuNhapKhos.
     */
    data: PhieuNhapKhoCreateManyInput | PhieuNhapKhoCreateManyInput[]
  }

  /**
   * PhieuNhapKho update
   */
  export type PhieuNhapKhoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    /**
     * The data needed to update a PhieuNhapKho.
     */
    data: XOR<PhieuNhapKhoUpdateInput, PhieuNhapKhoUncheckedUpdateInput>
    /**
     * Choose, which PhieuNhapKho to update.
     */
    where: PhieuNhapKhoWhereUniqueInput
  }

  /**
   * PhieuNhapKho updateMany
   */
  export type PhieuNhapKhoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PhieuNhapKhos.
     */
    data: XOR<PhieuNhapKhoUpdateManyMutationInput, PhieuNhapKhoUncheckedUpdateManyInput>
    /**
     * Filter which PhieuNhapKhos to update
     */
    where?: PhieuNhapKhoWhereInput
    /**
     * Limit how many PhieuNhapKhos to update.
     */
    limit?: number
  }

  /**
   * PhieuNhapKho upsert
   */
  export type PhieuNhapKhoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    /**
     * The filter to search for the PhieuNhapKho to update in case it exists.
     */
    where: PhieuNhapKhoWhereUniqueInput
    /**
     * In case the PhieuNhapKho found by the `where` argument doesn't exist, create a new PhieuNhapKho with this data.
     */
    create: XOR<PhieuNhapKhoCreateInput, PhieuNhapKhoUncheckedCreateInput>
    /**
     * In case the PhieuNhapKho was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PhieuNhapKhoUpdateInput, PhieuNhapKhoUncheckedUpdateInput>
  }

  /**
   * PhieuNhapKho delete
   */
  export type PhieuNhapKhoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
    /**
     * Filter which PhieuNhapKho to delete.
     */
    where: PhieuNhapKhoWhereUniqueInput
  }

  /**
   * PhieuNhapKho deleteMany
   */
  export type PhieuNhapKhoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PhieuNhapKhos to delete
     */
    where?: PhieuNhapKhoWhereInput
    /**
     * Limit how many PhieuNhapKhos to delete.
     */
    limit?: number
  }

  /**
   * PhieuNhapKho findRaw
   */
  export type PhieuNhapKhoFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * PhieuNhapKho aggregateRaw
   */
  export type PhieuNhapKhoAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * PhieuNhapKho.chi_tiet_phieu_nhaps
   */
  export type PhieuNhapKho$chi_tiet_phieu_nhapsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    where?: ChiTietPhieuNhapWhereInput
    orderBy?: ChiTietPhieuNhapOrderByWithRelationInput | ChiTietPhieuNhapOrderByWithRelationInput[]
    cursor?: ChiTietPhieuNhapWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChiTietPhieuNhapScalarFieldEnum | ChiTietPhieuNhapScalarFieldEnum[]
  }

  /**
   * PhieuNhapKho without action
   */
  export type PhieuNhapKhoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhieuNhapKho
     */
    select?: PhieuNhapKhoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhieuNhapKho
     */
    omit?: PhieuNhapKhoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhieuNhapKhoInclude<ExtArgs> | null
  }


  /**
   * Model SanPham
   */

  export type AggregateSanPham = {
    _count: SanPhamCountAggregateOutputType | null
    _avg: SanPhamAvgAggregateOutputType | null
    _sum: SanPhamSumAggregateOutputType | null
    _min: SanPhamMinAggregateOutputType | null
    _max: SanPhamMaxAggregateOutputType | null
  }

  export type SanPhamAvgAggregateOutputType = {
    gia_nhap: number | null
    gia_ban: number | null
    so_luong_ton: number | null
  }

  export type SanPhamSumAggregateOutputType = {
    gia_nhap: number | null
    gia_ban: number | null
    so_luong_ton: number | null
  }

  export type SanPhamMinAggregateOutputType = {
    id: string | null
    ma_vach: string | null
    ten_san_pham: string | null
    id_danh_muc: string | null
    id_nha_cung_cap: string | null
    don_vi_tinh: string | null
    gia_nhap: number | null
    gia_ban: number | null
    so_luong_ton: number | null
    ngay_tao: Date | null
    ngay_cap_nhat: Date | null
  }

  export type SanPhamMaxAggregateOutputType = {
    id: string | null
    ma_vach: string | null
    ten_san_pham: string | null
    id_danh_muc: string | null
    id_nha_cung_cap: string | null
    don_vi_tinh: string | null
    gia_nhap: number | null
    gia_ban: number | null
    so_luong_ton: number | null
    ngay_tao: Date | null
    ngay_cap_nhat: Date | null
  }

  export type SanPhamCountAggregateOutputType = {
    id: number
    ma_vach: number
    ten_san_pham: number
    id_danh_muc: number
    id_nha_cung_cap: number
    don_vi_tinh: number
    gia_nhap: number
    gia_ban: number
    so_luong_ton: number
    ngay_tao: number
    ngay_cap_nhat: number
    _all: number
  }


  export type SanPhamAvgAggregateInputType = {
    gia_nhap?: true
    gia_ban?: true
    so_luong_ton?: true
  }

  export type SanPhamSumAggregateInputType = {
    gia_nhap?: true
    gia_ban?: true
    so_luong_ton?: true
  }

  export type SanPhamMinAggregateInputType = {
    id?: true
    ma_vach?: true
    ten_san_pham?: true
    id_danh_muc?: true
    id_nha_cung_cap?: true
    don_vi_tinh?: true
    gia_nhap?: true
    gia_ban?: true
    so_luong_ton?: true
    ngay_tao?: true
    ngay_cap_nhat?: true
  }

  export type SanPhamMaxAggregateInputType = {
    id?: true
    ma_vach?: true
    ten_san_pham?: true
    id_danh_muc?: true
    id_nha_cung_cap?: true
    don_vi_tinh?: true
    gia_nhap?: true
    gia_ban?: true
    so_luong_ton?: true
    ngay_tao?: true
    ngay_cap_nhat?: true
  }

  export type SanPhamCountAggregateInputType = {
    id?: true
    ma_vach?: true
    ten_san_pham?: true
    id_danh_muc?: true
    id_nha_cung_cap?: true
    don_vi_tinh?: true
    gia_nhap?: true
    gia_ban?: true
    so_luong_ton?: true
    ngay_tao?: true
    ngay_cap_nhat?: true
    _all?: true
  }

  export type SanPhamAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SanPham to aggregate.
     */
    where?: SanPhamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SanPhams to fetch.
     */
    orderBy?: SanPhamOrderByWithRelationInput | SanPhamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SanPhamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SanPhams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SanPhams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SanPhams
    **/
    _count?: true | SanPhamCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SanPhamAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SanPhamSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SanPhamMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SanPhamMaxAggregateInputType
  }

  export type GetSanPhamAggregateType<T extends SanPhamAggregateArgs> = {
        [P in keyof T & keyof AggregateSanPham]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSanPham[P]>
      : GetScalarType<T[P], AggregateSanPham[P]>
  }




  export type SanPhamGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SanPhamWhereInput
    orderBy?: SanPhamOrderByWithAggregationInput | SanPhamOrderByWithAggregationInput[]
    by: SanPhamScalarFieldEnum[] | SanPhamScalarFieldEnum
    having?: SanPhamScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SanPhamCountAggregateInputType | true
    _avg?: SanPhamAvgAggregateInputType
    _sum?: SanPhamSumAggregateInputType
    _min?: SanPhamMinAggregateInputType
    _max?: SanPhamMaxAggregateInputType
  }

  export type SanPhamGroupByOutputType = {
    id: string
    ma_vach: string | null
    ten_san_pham: string
    id_danh_muc: string
    id_nha_cung_cap: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton: number
    ngay_tao: Date
    ngay_cap_nhat: Date | null
    _count: SanPhamCountAggregateOutputType | null
    _avg: SanPhamAvgAggregateOutputType | null
    _sum: SanPhamSumAggregateOutputType | null
    _min: SanPhamMinAggregateOutputType | null
    _max: SanPhamMaxAggregateOutputType | null
  }

  type GetSanPhamGroupByPayload<T extends SanPhamGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SanPhamGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SanPhamGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SanPhamGroupByOutputType[P]>
            : GetScalarType<T[P], SanPhamGroupByOutputType[P]>
        }
      >
    >


  export type SanPhamSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ma_vach?: boolean
    ten_san_pham?: boolean
    id_danh_muc?: boolean
    id_nha_cung_cap?: boolean
    don_vi_tinh?: boolean
    gia_nhap?: boolean
    gia_ban?: boolean
    so_luong_ton?: boolean
    ngay_tao?: boolean
    ngay_cap_nhat?: boolean
    danh_muc?: boolean | DanhMucDefaultArgs<ExtArgs>
    nha_cung_cap?: boolean | SanPham$nha_cung_capArgs<ExtArgs>
    chi_tiet_phieu_nhaps?: boolean | SanPham$chi_tiet_phieu_nhapsArgs<ExtArgs>
    chi_tiet_hoa_dons?: boolean | SanPham$chi_tiet_hoa_donsArgs<ExtArgs>
    _count?: boolean | SanPhamCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sanPham"]>



  export type SanPhamSelectScalar = {
    id?: boolean
    ma_vach?: boolean
    ten_san_pham?: boolean
    id_danh_muc?: boolean
    id_nha_cung_cap?: boolean
    don_vi_tinh?: boolean
    gia_nhap?: boolean
    gia_ban?: boolean
    so_luong_ton?: boolean
    ngay_tao?: boolean
    ngay_cap_nhat?: boolean
  }

  export type SanPhamOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "ma_vach" | "ten_san_pham" | "id_danh_muc" | "id_nha_cung_cap" | "don_vi_tinh" | "gia_nhap" | "gia_ban" | "so_luong_ton" | "ngay_tao" | "ngay_cap_nhat", ExtArgs["result"]["sanPham"]>
  export type SanPhamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    danh_muc?: boolean | DanhMucDefaultArgs<ExtArgs>
    nha_cung_cap?: boolean | SanPham$nha_cung_capArgs<ExtArgs>
    chi_tiet_phieu_nhaps?: boolean | SanPham$chi_tiet_phieu_nhapsArgs<ExtArgs>
    chi_tiet_hoa_dons?: boolean | SanPham$chi_tiet_hoa_donsArgs<ExtArgs>
    _count?: boolean | SanPhamCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $SanPhamPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SanPham"
    objects: {
      danh_muc: Prisma.$DanhMucPayload<ExtArgs>
      nha_cung_cap: Prisma.$NhaCungCapPayload<ExtArgs> | null
      chi_tiet_phieu_nhaps: Prisma.$ChiTietPhieuNhapPayload<ExtArgs>[]
      chi_tiet_hoa_dons: Prisma.$ChiTietHoaDonPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ma_vach: string | null
      ten_san_pham: string
      id_danh_muc: string
      id_nha_cung_cap: string
      don_vi_tinh: string
      gia_nhap: number
      gia_ban: number
      so_luong_ton: number
      ngay_tao: Date
      ngay_cap_nhat: Date | null
    }, ExtArgs["result"]["sanPham"]>
    composites: {}
  }

  type SanPhamGetPayload<S extends boolean | null | undefined | SanPhamDefaultArgs> = $Result.GetResult<Prisma.$SanPhamPayload, S>

  type SanPhamCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SanPhamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SanPhamCountAggregateInputType | true
    }

  export interface SanPhamDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SanPham'], meta: { name: 'SanPham' } }
    /**
     * Find zero or one SanPham that matches the filter.
     * @param {SanPhamFindUniqueArgs} args - Arguments to find a SanPham
     * @example
     * // Get one SanPham
     * const sanPham = await prisma.sanPham.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SanPhamFindUniqueArgs>(args: SelectSubset<T, SanPhamFindUniqueArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SanPham that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SanPhamFindUniqueOrThrowArgs} args - Arguments to find a SanPham
     * @example
     * // Get one SanPham
     * const sanPham = await prisma.sanPham.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SanPhamFindUniqueOrThrowArgs>(args: SelectSubset<T, SanPhamFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SanPham that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SanPhamFindFirstArgs} args - Arguments to find a SanPham
     * @example
     * // Get one SanPham
     * const sanPham = await prisma.sanPham.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SanPhamFindFirstArgs>(args?: SelectSubset<T, SanPhamFindFirstArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SanPham that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SanPhamFindFirstOrThrowArgs} args - Arguments to find a SanPham
     * @example
     * // Get one SanPham
     * const sanPham = await prisma.sanPham.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SanPhamFindFirstOrThrowArgs>(args?: SelectSubset<T, SanPhamFindFirstOrThrowArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SanPhams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SanPhamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SanPhams
     * const sanPhams = await prisma.sanPham.findMany()
     * 
     * // Get first 10 SanPhams
     * const sanPhams = await prisma.sanPham.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sanPhamWithIdOnly = await prisma.sanPham.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SanPhamFindManyArgs>(args?: SelectSubset<T, SanPhamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SanPham.
     * @param {SanPhamCreateArgs} args - Arguments to create a SanPham.
     * @example
     * // Create one SanPham
     * const SanPham = await prisma.sanPham.create({
     *   data: {
     *     // ... data to create a SanPham
     *   }
     * })
     * 
     */
    create<T extends SanPhamCreateArgs>(args: SelectSubset<T, SanPhamCreateArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SanPhams.
     * @param {SanPhamCreateManyArgs} args - Arguments to create many SanPhams.
     * @example
     * // Create many SanPhams
     * const sanPham = await prisma.sanPham.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SanPhamCreateManyArgs>(args?: SelectSubset<T, SanPhamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a SanPham.
     * @param {SanPhamDeleteArgs} args - Arguments to delete one SanPham.
     * @example
     * // Delete one SanPham
     * const SanPham = await prisma.sanPham.delete({
     *   where: {
     *     // ... filter to delete one SanPham
     *   }
     * })
     * 
     */
    delete<T extends SanPhamDeleteArgs>(args: SelectSubset<T, SanPhamDeleteArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SanPham.
     * @param {SanPhamUpdateArgs} args - Arguments to update one SanPham.
     * @example
     * // Update one SanPham
     * const sanPham = await prisma.sanPham.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SanPhamUpdateArgs>(args: SelectSubset<T, SanPhamUpdateArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SanPhams.
     * @param {SanPhamDeleteManyArgs} args - Arguments to filter SanPhams to delete.
     * @example
     * // Delete a few SanPhams
     * const { count } = await prisma.sanPham.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SanPhamDeleteManyArgs>(args?: SelectSubset<T, SanPhamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SanPhams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SanPhamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SanPhams
     * const sanPham = await prisma.sanPham.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SanPhamUpdateManyArgs>(args: SelectSubset<T, SanPhamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SanPham.
     * @param {SanPhamUpsertArgs} args - Arguments to update or create a SanPham.
     * @example
     * // Update or create a SanPham
     * const sanPham = await prisma.sanPham.upsert({
     *   create: {
     *     // ... data to create a SanPham
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SanPham we want to update
     *   }
     * })
     */
    upsert<T extends SanPhamUpsertArgs>(args: SelectSubset<T, SanPhamUpsertArgs<ExtArgs>>): Prisma__SanPhamClient<$Result.GetResult<Prisma.$SanPhamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SanPhams that matches the filter.
     * @param {SanPhamFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const sanPham = await prisma.sanPham.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: SanPhamFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a SanPham.
     * @param {SanPhamAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const sanPham = await prisma.sanPham.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: SanPhamAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of SanPhams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SanPhamCountArgs} args - Arguments to filter SanPhams to count.
     * @example
     * // Count the number of SanPhams
     * const count = await prisma.sanPham.count({
     *   where: {
     *     // ... the filter for the SanPhams we want to count
     *   }
     * })
    **/
    count<T extends SanPhamCountArgs>(
      args?: Subset<T, SanPhamCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SanPhamCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SanPham.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SanPhamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SanPhamAggregateArgs>(args: Subset<T, SanPhamAggregateArgs>): Prisma.PrismaPromise<GetSanPhamAggregateType<T>>

    /**
     * Group by SanPham.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SanPhamGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SanPhamGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SanPhamGroupByArgs['orderBy'] }
        : { orderBy?: SanPhamGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SanPhamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSanPhamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SanPham model
   */
  readonly fields: SanPhamFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SanPham.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SanPhamClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    danh_muc<T extends DanhMucDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DanhMucDefaultArgs<ExtArgs>>): Prisma__DanhMucClient<$Result.GetResult<Prisma.$DanhMucPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    nha_cung_cap<T extends SanPham$nha_cung_capArgs<ExtArgs> = {}>(args?: Subset<T, SanPham$nha_cung_capArgs<ExtArgs>>): Prisma__NhaCungCapClient<$Result.GetResult<Prisma.$NhaCungCapPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    chi_tiet_phieu_nhaps<T extends SanPham$chi_tiet_phieu_nhapsArgs<ExtArgs> = {}>(args?: Subset<T, SanPham$chi_tiet_phieu_nhapsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChiTietPhieuNhapPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    chi_tiet_hoa_dons<T extends SanPham$chi_tiet_hoa_donsArgs<ExtArgs> = {}>(args?: Subset<T, SanPham$chi_tiet_hoa_donsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChiTietHoaDonPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SanPham model
   */
  interface SanPhamFieldRefs {
    readonly id: FieldRef<"SanPham", 'String'>
    readonly ma_vach: FieldRef<"SanPham", 'String'>
    readonly ten_san_pham: FieldRef<"SanPham", 'String'>
    readonly id_danh_muc: FieldRef<"SanPham", 'String'>
    readonly id_nha_cung_cap: FieldRef<"SanPham", 'String'>
    readonly don_vi_tinh: FieldRef<"SanPham", 'String'>
    readonly gia_nhap: FieldRef<"SanPham", 'Float'>
    readonly gia_ban: FieldRef<"SanPham", 'Float'>
    readonly so_luong_ton: FieldRef<"SanPham", 'Int'>
    readonly ngay_tao: FieldRef<"SanPham", 'DateTime'>
    readonly ngay_cap_nhat: FieldRef<"SanPham", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SanPham findUnique
   */
  export type SanPhamFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    /**
     * Filter, which SanPham to fetch.
     */
    where: SanPhamWhereUniqueInput
  }

  /**
   * SanPham findUniqueOrThrow
   */
  export type SanPhamFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    /**
     * Filter, which SanPham to fetch.
     */
    where: SanPhamWhereUniqueInput
  }

  /**
   * SanPham findFirst
   */
  export type SanPhamFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    /**
     * Filter, which SanPham to fetch.
     */
    where?: SanPhamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SanPhams to fetch.
     */
    orderBy?: SanPhamOrderByWithRelationInput | SanPhamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SanPhams.
     */
    cursor?: SanPhamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SanPhams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SanPhams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SanPhams.
     */
    distinct?: SanPhamScalarFieldEnum | SanPhamScalarFieldEnum[]
  }

  /**
   * SanPham findFirstOrThrow
   */
  export type SanPhamFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    /**
     * Filter, which SanPham to fetch.
     */
    where?: SanPhamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SanPhams to fetch.
     */
    orderBy?: SanPhamOrderByWithRelationInput | SanPhamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SanPhams.
     */
    cursor?: SanPhamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SanPhams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SanPhams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SanPhams.
     */
    distinct?: SanPhamScalarFieldEnum | SanPhamScalarFieldEnum[]
  }

  /**
   * SanPham findMany
   */
  export type SanPhamFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    /**
     * Filter, which SanPhams to fetch.
     */
    where?: SanPhamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SanPhams to fetch.
     */
    orderBy?: SanPhamOrderByWithRelationInput | SanPhamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SanPhams.
     */
    cursor?: SanPhamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SanPhams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SanPhams.
     */
    skip?: number
    distinct?: SanPhamScalarFieldEnum | SanPhamScalarFieldEnum[]
  }

  /**
   * SanPham create
   */
  export type SanPhamCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    /**
     * The data needed to create a SanPham.
     */
    data: XOR<SanPhamCreateInput, SanPhamUncheckedCreateInput>
  }

  /**
   * SanPham createMany
   */
  export type SanPhamCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SanPhams.
     */
    data: SanPhamCreateManyInput | SanPhamCreateManyInput[]
  }

  /**
   * SanPham update
   */
  export type SanPhamUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    /**
     * The data needed to update a SanPham.
     */
    data: XOR<SanPhamUpdateInput, SanPhamUncheckedUpdateInput>
    /**
     * Choose, which SanPham to update.
     */
    where: SanPhamWhereUniqueInput
  }

  /**
   * SanPham updateMany
   */
  export type SanPhamUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SanPhams.
     */
    data: XOR<SanPhamUpdateManyMutationInput, SanPhamUncheckedUpdateManyInput>
    /**
     * Filter which SanPhams to update
     */
    where?: SanPhamWhereInput
    /**
     * Limit how many SanPhams to update.
     */
    limit?: number
  }

  /**
   * SanPham upsert
   */
  export type SanPhamUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    /**
     * The filter to search for the SanPham to update in case it exists.
     */
    where: SanPhamWhereUniqueInput
    /**
     * In case the SanPham found by the `where` argument doesn't exist, create a new SanPham with this data.
     */
    create: XOR<SanPhamCreateInput, SanPhamUncheckedCreateInput>
    /**
     * In case the SanPham was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SanPhamUpdateInput, SanPhamUncheckedUpdateInput>
  }

  /**
   * SanPham delete
   */
  export type SanPhamDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
    /**
     * Filter which SanPham to delete.
     */
    where: SanPhamWhereUniqueInput
  }

  /**
   * SanPham deleteMany
   */
  export type SanPhamDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SanPhams to delete
     */
    where?: SanPhamWhereInput
    /**
     * Limit how many SanPhams to delete.
     */
    limit?: number
  }

  /**
   * SanPham findRaw
   */
  export type SanPhamFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * SanPham aggregateRaw
   */
  export type SanPhamAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * SanPham.nha_cung_cap
   */
  export type SanPham$nha_cung_capArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NhaCungCap
     */
    select?: NhaCungCapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NhaCungCap
     */
    omit?: NhaCungCapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NhaCungCapInclude<ExtArgs> | null
    where?: NhaCungCapWhereInput
  }

  /**
   * SanPham.chi_tiet_phieu_nhaps
   */
  export type SanPham$chi_tiet_phieu_nhapsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietPhieuNhap
     */
    select?: ChiTietPhieuNhapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietPhieuNhap
     */
    omit?: ChiTietPhieuNhapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietPhieuNhapInclude<ExtArgs> | null
    where?: ChiTietPhieuNhapWhereInput
    orderBy?: ChiTietPhieuNhapOrderByWithRelationInput | ChiTietPhieuNhapOrderByWithRelationInput[]
    cursor?: ChiTietPhieuNhapWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChiTietPhieuNhapScalarFieldEnum | ChiTietPhieuNhapScalarFieldEnum[]
  }

  /**
   * SanPham.chi_tiet_hoa_dons
   */
  export type SanPham$chi_tiet_hoa_donsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChiTietHoaDon
     */
    select?: ChiTietHoaDonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChiTietHoaDon
     */
    omit?: ChiTietHoaDonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChiTietHoaDonInclude<ExtArgs> | null
    where?: ChiTietHoaDonWhereInput
    orderBy?: ChiTietHoaDonOrderByWithRelationInput | ChiTietHoaDonOrderByWithRelationInput[]
    cursor?: ChiTietHoaDonWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChiTietHoaDonScalarFieldEnum | ChiTietHoaDonScalarFieldEnum[]
  }

  /**
   * SanPham without action
   */
  export type SanPhamDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SanPham
     */
    select?: SanPhamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SanPham
     */
    omit?: SanPhamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SanPhamInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const ChiTietHoaDonScalarFieldEnum: {
    id: 'id',
    id_hoa_don: 'id_hoa_don',
    id_san_pham: 'id_san_pham',
    so_luong: 'so_luong',
    gia_ban_thuc_te: 'gia_ban_thuc_te'
  };

  export type ChiTietHoaDonScalarFieldEnum = (typeof ChiTietHoaDonScalarFieldEnum)[keyof typeof ChiTietHoaDonScalarFieldEnum]


  export const ChiTietPhieuNhapScalarFieldEnum: {
    id: 'id',
    id_phieu_nhap: 'id_phieu_nhap',
    id_san_pham: 'id_san_pham',
    so_luong: 'so_luong',
    gia_nhap_thuc_te: 'gia_nhap_thuc_te'
  };

  export type ChiTietPhieuNhapScalarFieldEnum = (typeof ChiTietPhieuNhapScalarFieldEnum)[keyof typeof ChiTietPhieuNhapScalarFieldEnum]


  export const DanhMucScalarFieldEnum: {
    id: 'id',
    ten_danh_muc: 'ten_danh_muc',
    mo_ta: 'mo_ta'
  };

  export type DanhMucScalarFieldEnum = (typeof DanhMucScalarFieldEnum)[keyof typeof DanhMucScalarFieldEnum]


  export const HoaDonBanScalarFieldEnum: {
    id: 'id',
    id_nguoi_dung: 'id_nguoi_dung',
    id_khach_hang: 'id_khach_hang',
    tong_tien: 'tong_tien',
    tien_khach_dua: 'tien_khach_dua',
    phuong_thuc_thanh_toan: 'phuong_thuc_thanh_toan',
    trang_thai: 'trang_thai',
    ngay_tao: 'ngay_tao'
  };

  export type HoaDonBanScalarFieldEnum = (typeof HoaDonBanScalarFieldEnum)[keyof typeof HoaDonBanScalarFieldEnum]


  export const KhachHangScalarFieldEnum: {
    id: 'id',
    ten_khach_hang: 'ten_khach_hang',
    so_dien_thoai: 'so_dien_thoai',
    tien_no: 'tien_no',
    diem_tich_luy: 'diem_tich_luy',
    ngay_tao: 'ngay_tao'
  };

  export type KhachHangScalarFieldEnum = (typeof KhachHangScalarFieldEnum)[keyof typeof KhachHangScalarFieldEnum]


  export const NguoiDungScalarFieldEnum: {
    id: 'id',
    ten_dang_nhap: 'ten_dang_nhap',
    mat_khau: 'mat_khau',
    ho_ten: 'ho_ten',
    vai_tro: 'vai_tro',
    ngay_tao: 'ngay_tao',
    gioi_tinh: 'gioi_tinh',
    email: 'email',
    so_dien_thoai: 'so_dien_thoai',
    ngay_cap_nhat: 'ngay_cap_nhat',
    id_mxh: 'id_mxh',
    loai_mxh: 'loai_mxh'
  };

  export type NguoiDungScalarFieldEnum = (typeof NguoiDungScalarFieldEnum)[keyof typeof NguoiDungScalarFieldEnum]


  export const NhaCungCapScalarFieldEnum: {
    id: 'id',
    ten_nha_cung_cap: 'ten_nha_cung_cap',
    so_dien_thoai: 'so_dien_thoai',
    dia_chi: 'dia_chi',
    tien_no: 'tien_no'
  };

  export type NhaCungCapScalarFieldEnum = (typeof NhaCungCapScalarFieldEnum)[keyof typeof NhaCungCapScalarFieldEnum]


  export const PhieuNhapKhoScalarFieldEnum: {
    id: 'id',
    id_nha_cung_cap: 'id_nha_cung_cap',
    id_nguoi_dung: 'id_nguoi_dung',
    tong_tien: 'tong_tien',
    tien_da_tra: 'tien_da_tra',
    trang_thai: 'trang_thai',
    ngay_tao: 'ngay_tao'
  };

  export type PhieuNhapKhoScalarFieldEnum = (typeof PhieuNhapKhoScalarFieldEnum)[keyof typeof PhieuNhapKhoScalarFieldEnum]


  export const SanPhamScalarFieldEnum: {
    id: 'id',
    ma_vach: 'ma_vach',
    ten_san_pham: 'ten_san_pham',
    id_danh_muc: 'id_danh_muc',
    id_nha_cung_cap: 'id_nha_cung_cap',
    don_vi_tinh: 'don_vi_tinh',
    gia_nhap: 'gia_nhap',
    gia_ban: 'gia_ban',
    so_luong_ton: 'so_luong_ton',
    ngay_tao: 'ngay_tao',
    ngay_cap_nhat: 'ngay_cap_nhat'
  };

  export type SanPhamScalarFieldEnum = (typeof SanPhamScalarFieldEnum)[keyof typeof SanPhamScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'VaiTro'
   */
  export type EnumVaiTroFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VaiTro'>
    


  /**
   * Reference to a field of type 'VaiTro[]'
   */
  export type ListEnumVaiTroFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VaiTro[]'>
    


  /**
   * Reference to a field of type 'isGender'
   */
  export type EnumisGenderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'isGender'>
    


  /**
   * Reference to a field of type 'isGender[]'
   */
  export type ListEnumisGenderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'isGender[]'>
    


  /**
   * Reference to a field of type 'loaiXh'
   */
  export type EnumloaiXhFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'loaiXh'>
    


  /**
   * Reference to a field of type 'loaiXh[]'
   */
  export type ListEnumloaiXhFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'loaiXh[]'>
    
  /**
   * Deep Input Types
   */


  export type ChiTietHoaDonWhereInput = {
    AND?: ChiTietHoaDonWhereInput | ChiTietHoaDonWhereInput[]
    OR?: ChiTietHoaDonWhereInput[]
    NOT?: ChiTietHoaDonWhereInput | ChiTietHoaDonWhereInput[]
    id?: StringFilter<"ChiTietHoaDon"> | string
    id_hoa_don?: StringFilter<"ChiTietHoaDon"> | string
    id_san_pham?: StringFilter<"ChiTietHoaDon"> | string
    so_luong?: IntFilter<"ChiTietHoaDon"> | number
    gia_ban_thuc_te?: FloatFilter<"ChiTietHoaDon"> | number
    hoa_don_ban?: XOR<HoaDonBanScalarRelationFilter, HoaDonBanWhereInput>
    san_pham?: XOR<SanPhamScalarRelationFilter, SanPhamWhereInput>
  }

  export type ChiTietHoaDonOrderByWithRelationInput = {
    id?: SortOrder
    id_hoa_don?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_ban_thuc_te?: SortOrder
    hoa_don_ban?: HoaDonBanOrderByWithRelationInput
    san_pham?: SanPhamOrderByWithRelationInput
  }

  export type ChiTietHoaDonWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ChiTietHoaDonWhereInput | ChiTietHoaDonWhereInput[]
    OR?: ChiTietHoaDonWhereInput[]
    NOT?: ChiTietHoaDonWhereInput | ChiTietHoaDonWhereInput[]
    id_hoa_don?: StringFilter<"ChiTietHoaDon"> | string
    id_san_pham?: StringFilter<"ChiTietHoaDon"> | string
    so_luong?: IntFilter<"ChiTietHoaDon"> | number
    gia_ban_thuc_te?: FloatFilter<"ChiTietHoaDon"> | number
    hoa_don_ban?: XOR<HoaDonBanScalarRelationFilter, HoaDonBanWhereInput>
    san_pham?: XOR<SanPhamScalarRelationFilter, SanPhamWhereInput>
  }, "id">

  export type ChiTietHoaDonOrderByWithAggregationInput = {
    id?: SortOrder
    id_hoa_don?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_ban_thuc_te?: SortOrder
    _count?: ChiTietHoaDonCountOrderByAggregateInput
    _avg?: ChiTietHoaDonAvgOrderByAggregateInput
    _max?: ChiTietHoaDonMaxOrderByAggregateInput
    _min?: ChiTietHoaDonMinOrderByAggregateInput
    _sum?: ChiTietHoaDonSumOrderByAggregateInput
  }

  export type ChiTietHoaDonScalarWhereWithAggregatesInput = {
    AND?: ChiTietHoaDonScalarWhereWithAggregatesInput | ChiTietHoaDonScalarWhereWithAggregatesInput[]
    OR?: ChiTietHoaDonScalarWhereWithAggregatesInput[]
    NOT?: ChiTietHoaDonScalarWhereWithAggregatesInput | ChiTietHoaDonScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ChiTietHoaDon"> | string
    id_hoa_don?: StringWithAggregatesFilter<"ChiTietHoaDon"> | string
    id_san_pham?: StringWithAggregatesFilter<"ChiTietHoaDon"> | string
    so_luong?: IntWithAggregatesFilter<"ChiTietHoaDon"> | number
    gia_ban_thuc_te?: FloatWithAggregatesFilter<"ChiTietHoaDon"> | number
  }

  export type ChiTietPhieuNhapWhereInput = {
    AND?: ChiTietPhieuNhapWhereInput | ChiTietPhieuNhapWhereInput[]
    OR?: ChiTietPhieuNhapWhereInput[]
    NOT?: ChiTietPhieuNhapWhereInput | ChiTietPhieuNhapWhereInput[]
    id?: StringFilter<"ChiTietPhieuNhap"> | string
    id_phieu_nhap?: StringFilter<"ChiTietPhieuNhap"> | string
    id_san_pham?: StringFilter<"ChiTietPhieuNhap"> | string
    so_luong?: IntFilter<"ChiTietPhieuNhap"> | number
    gia_nhap_thuc_te?: FloatFilter<"ChiTietPhieuNhap"> | number
    phieu_nhap_kho?: XOR<PhieuNhapKhoScalarRelationFilter, PhieuNhapKhoWhereInput>
    san_pham?: XOR<SanPhamScalarRelationFilter, SanPhamWhereInput>
  }

  export type ChiTietPhieuNhapOrderByWithRelationInput = {
    id?: SortOrder
    id_phieu_nhap?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_nhap_thuc_te?: SortOrder
    phieu_nhap_kho?: PhieuNhapKhoOrderByWithRelationInput
    san_pham?: SanPhamOrderByWithRelationInput
  }

  export type ChiTietPhieuNhapWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ChiTietPhieuNhapWhereInput | ChiTietPhieuNhapWhereInput[]
    OR?: ChiTietPhieuNhapWhereInput[]
    NOT?: ChiTietPhieuNhapWhereInput | ChiTietPhieuNhapWhereInput[]
    id_phieu_nhap?: StringFilter<"ChiTietPhieuNhap"> | string
    id_san_pham?: StringFilter<"ChiTietPhieuNhap"> | string
    so_luong?: IntFilter<"ChiTietPhieuNhap"> | number
    gia_nhap_thuc_te?: FloatFilter<"ChiTietPhieuNhap"> | number
    phieu_nhap_kho?: XOR<PhieuNhapKhoScalarRelationFilter, PhieuNhapKhoWhereInput>
    san_pham?: XOR<SanPhamScalarRelationFilter, SanPhamWhereInput>
  }, "id">

  export type ChiTietPhieuNhapOrderByWithAggregationInput = {
    id?: SortOrder
    id_phieu_nhap?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_nhap_thuc_te?: SortOrder
    _count?: ChiTietPhieuNhapCountOrderByAggregateInput
    _avg?: ChiTietPhieuNhapAvgOrderByAggregateInput
    _max?: ChiTietPhieuNhapMaxOrderByAggregateInput
    _min?: ChiTietPhieuNhapMinOrderByAggregateInput
    _sum?: ChiTietPhieuNhapSumOrderByAggregateInput
  }

  export type ChiTietPhieuNhapScalarWhereWithAggregatesInput = {
    AND?: ChiTietPhieuNhapScalarWhereWithAggregatesInput | ChiTietPhieuNhapScalarWhereWithAggregatesInput[]
    OR?: ChiTietPhieuNhapScalarWhereWithAggregatesInput[]
    NOT?: ChiTietPhieuNhapScalarWhereWithAggregatesInput | ChiTietPhieuNhapScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ChiTietPhieuNhap"> | string
    id_phieu_nhap?: StringWithAggregatesFilter<"ChiTietPhieuNhap"> | string
    id_san_pham?: StringWithAggregatesFilter<"ChiTietPhieuNhap"> | string
    so_luong?: IntWithAggregatesFilter<"ChiTietPhieuNhap"> | number
    gia_nhap_thuc_te?: FloatWithAggregatesFilter<"ChiTietPhieuNhap"> | number
  }

  export type DanhMucWhereInput = {
    AND?: DanhMucWhereInput | DanhMucWhereInput[]
    OR?: DanhMucWhereInput[]
    NOT?: DanhMucWhereInput | DanhMucWhereInput[]
    id?: StringFilter<"DanhMuc"> | string
    ten_danh_muc?: StringFilter<"DanhMuc"> | string
    mo_ta?: StringNullableFilter<"DanhMuc"> | string | null
    san_phams?: SanPhamListRelationFilter
  }

  export type DanhMucOrderByWithRelationInput = {
    id?: SortOrder
    ten_danh_muc?: SortOrder
    mo_ta?: SortOrder
    san_phams?: SanPhamOrderByRelationAggregateInput
  }

  export type DanhMucWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    ten_danh_muc?: string
    AND?: DanhMucWhereInput | DanhMucWhereInput[]
    OR?: DanhMucWhereInput[]
    NOT?: DanhMucWhereInput | DanhMucWhereInput[]
    mo_ta?: StringNullableFilter<"DanhMuc"> | string | null
    san_phams?: SanPhamListRelationFilter
  }, "id" | "ten_danh_muc">

  export type DanhMucOrderByWithAggregationInput = {
    id?: SortOrder
    ten_danh_muc?: SortOrder
    mo_ta?: SortOrder
    _count?: DanhMucCountOrderByAggregateInput
    _max?: DanhMucMaxOrderByAggregateInput
    _min?: DanhMucMinOrderByAggregateInput
  }

  export type DanhMucScalarWhereWithAggregatesInput = {
    AND?: DanhMucScalarWhereWithAggregatesInput | DanhMucScalarWhereWithAggregatesInput[]
    OR?: DanhMucScalarWhereWithAggregatesInput[]
    NOT?: DanhMucScalarWhereWithAggregatesInput | DanhMucScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DanhMuc"> | string
    ten_danh_muc?: StringWithAggregatesFilter<"DanhMuc"> | string
    mo_ta?: StringNullableWithAggregatesFilter<"DanhMuc"> | string | null
  }

  export type HoaDonBanWhereInput = {
    AND?: HoaDonBanWhereInput | HoaDonBanWhereInput[]
    OR?: HoaDonBanWhereInput[]
    NOT?: HoaDonBanWhereInput | HoaDonBanWhereInput[]
    id?: StringFilter<"HoaDonBan"> | string
    id_nguoi_dung?: StringFilter<"HoaDonBan"> | string
    id_khach_hang?: StringFilter<"HoaDonBan"> | string
    tong_tien?: FloatFilter<"HoaDonBan"> | number
    tien_khach_dua?: FloatFilter<"HoaDonBan"> | number
    phuong_thuc_thanh_toan?: StringFilter<"HoaDonBan"> | string
    trang_thai?: StringFilter<"HoaDonBan"> | string
    ngay_tao?: DateTimeFilter<"HoaDonBan"> | Date | string
    nguoi_dung?: XOR<NguoiDungScalarRelationFilter, NguoiDungWhereInput>
    khach_hang?: XOR<KhachHangNullableScalarRelationFilter, KhachHangWhereInput> | null
    chi_tiet_hoa_dons?: ChiTietHoaDonListRelationFilter
  }

  export type HoaDonBanOrderByWithRelationInput = {
    id?: SortOrder
    id_nguoi_dung?: SortOrder
    id_khach_hang?: SortOrder
    tong_tien?: SortOrder
    tien_khach_dua?: SortOrder
    phuong_thuc_thanh_toan?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
    nguoi_dung?: NguoiDungOrderByWithRelationInput
    khach_hang?: KhachHangOrderByWithRelationInput
    chi_tiet_hoa_dons?: ChiTietHoaDonOrderByRelationAggregateInput
  }

  export type HoaDonBanWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: HoaDonBanWhereInput | HoaDonBanWhereInput[]
    OR?: HoaDonBanWhereInput[]
    NOT?: HoaDonBanWhereInput | HoaDonBanWhereInput[]
    id_nguoi_dung?: StringFilter<"HoaDonBan"> | string
    id_khach_hang?: StringFilter<"HoaDonBan"> | string
    tong_tien?: FloatFilter<"HoaDonBan"> | number
    tien_khach_dua?: FloatFilter<"HoaDonBan"> | number
    phuong_thuc_thanh_toan?: StringFilter<"HoaDonBan"> | string
    trang_thai?: StringFilter<"HoaDonBan"> | string
    ngay_tao?: DateTimeFilter<"HoaDonBan"> | Date | string
    nguoi_dung?: XOR<NguoiDungScalarRelationFilter, NguoiDungWhereInput>
    khach_hang?: XOR<KhachHangNullableScalarRelationFilter, KhachHangWhereInput> | null
    chi_tiet_hoa_dons?: ChiTietHoaDonListRelationFilter
  }, "id">

  export type HoaDonBanOrderByWithAggregationInput = {
    id?: SortOrder
    id_nguoi_dung?: SortOrder
    id_khach_hang?: SortOrder
    tong_tien?: SortOrder
    tien_khach_dua?: SortOrder
    phuong_thuc_thanh_toan?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
    _count?: HoaDonBanCountOrderByAggregateInput
    _avg?: HoaDonBanAvgOrderByAggregateInput
    _max?: HoaDonBanMaxOrderByAggregateInput
    _min?: HoaDonBanMinOrderByAggregateInput
    _sum?: HoaDonBanSumOrderByAggregateInput
  }

  export type HoaDonBanScalarWhereWithAggregatesInput = {
    AND?: HoaDonBanScalarWhereWithAggregatesInput | HoaDonBanScalarWhereWithAggregatesInput[]
    OR?: HoaDonBanScalarWhereWithAggregatesInput[]
    NOT?: HoaDonBanScalarWhereWithAggregatesInput | HoaDonBanScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"HoaDonBan"> | string
    id_nguoi_dung?: StringWithAggregatesFilter<"HoaDonBan"> | string
    id_khach_hang?: StringWithAggregatesFilter<"HoaDonBan"> | string
    tong_tien?: FloatWithAggregatesFilter<"HoaDonBan"> | number
    tien_khach_dua?: FloatWithAggregatesFilter<"HoaDonBan"> | number
    phuong_thuc_thanh_toan?: StringWithAggregatesFilter<"HoaDonBan"> | string
    trang_thai?: StringWithAggregatesFilter<"HoaDonBan"> | string
    ngay_tao?: DateTimeWithAggregatesFilter<"HoaDonBan"> | Date | string
  }

  export type KhachHangWhereInput = {
    AND?: KhachHangWhereInput | KhachHangWhereInput[]
    OR?: KhachHangWhereInput[]
    NOT?: KhachHangWhereInput | KhachHangWhereInput[]
    id?: StringFilter<"KhachHang"> | string
    ten_khach_hang?: StringFilter<"KhachHang"> | string
    so_dien_thoai?: StringFilter<"KhachHang"> | string
    tien_no?: FloatFilter<"KhachHang"> | number
    diem_tich_luy?: IntFilter<"KhachHang"> | number
    ngay_tao?: DateTimeFilter<"KhachHang"> | Date | string
    hoa_don_bans?: HoaDonBanListRelationFilter
  }

  export type KhachHangOrderByWithRelationInput = {
    id?: SortOrder
    ten_khach_hang?: SortOrder
    so_dien_thoai?: SortOrder
    tien_no?: SortOrder
    diem_tich_luy?: SortOrder
    ngay_tao?: SortOrder
    hoa_don_bans?: HoaDonBanOrderByRelationAggregateInput
  }

  export type KhachHangWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    so_dien_thoai?: string
    AND?: KhachHangWhereInput | KhachHangWhereInput[]
    OR?: KhachHangWhereInput[]
    NOT?: KhachHangWhereInput | KhachHangWhereInput[]
    ten_khach_hang?: StringFilter<"KhachHang"> | string
    tien_no?: FloatFilter<"KhachHang"> | number
    diem_tich_luy?: IntFilter<"KhachHang"> | number
    ngay_tao?: DateTimeFilter<"KhachHang"> | Date | string
    hoa_don_bans?: HoaDonBanListRelationFilter
  }, "id" | "so_dien_thoai">

  export type KhachHangOrderByWithAggregationInput = {
    id?: SortOrder
    ten_khach_hang?: SortOrder
    so_dien_thoai?: SortOrder
    tien_no?: SortOrder
    diem_tich_luy?: SortOrder
    ngay_tao?: SortOrder
    _count?: KhachHangCountOrderByAggregateInput
    _avg?: KhachHangAvgOrderByAggregateInput
    _max?: KhachHangMaxOrderByAggregateInput
    _min?: KhachHangMinOrderByAggregateInput
    _sum?: KhachHangSumOrderByAggregateInput
  }

  export type KhachHangScalarWhereWithAggregatesInput = {
    AND?: KhachHangScalarWhereWithAggregatesInput | KhachHangScalarWhereWithAggregatesInput[]
    OR?: KhachHangScalarWhereWithAggregatesInput[]
    NOT?: KhachHangScalarWhereWithAggregatesInput | KhachHangScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"KhachHang"> | string
    ten_khach_hang?: StringWithAggregatesFilter<"KhachHang"> | string
    so_dien_thoai?: StringWithAggregatesFilter<"KhachHang"> | string
    tien_no?: FloatWithAggregatesFilter<"KhachHang"> | number
    diem_tich_luy?: IntWithAggregatesFilter<"KhachHang"> | number
    ngay_tao?: DateTimeWithAggregatesFilter<"KhachHang"> | Date | string
  }

  export type NguoiDungWhereInput = {
    AND?: NguoiDungWhereInput | NguoiDungWhereInput[]
    OR?: NguoiDungWhereInput[]
    NOT?: NguoiDungWhereInput | NguoiDungWhereInput[]
    id?: StringFilter<"NguoiDung"> | string
    ten_dang_nhap?: StringFilter<"NguoiDung"> | string
    mat_khau?: StringNullableFilter<"NguoiDung"> | string | null
    ho_ten?: StringNullableFilter<"NguoiDung"> | string | null
    vai_tro?: EnumVaiTroFilter<"NguoiDung"> | $Enums.VaiTro
    ngay_tao?: DateTimeFilter<"NguoiDung"> | Date | string
    gioi_tinh?: EnumisGenderNullableFilter<"NguoiDung"> | $Enums.isGender | null
    email?: StringNullableFilter<"NguoiDung"> | string | null
    so_dien_thoai?: StringNullableFilter<"NguoiDung"> | string | null
    ngay_cap_nhat?: DateTimeFilter<"NguoiDung"> | Date | string
    id_mxh?: StringNullableFilter<"NguoiDung"> | string | null
    loai_mxh?: EnumloaiXhNullableFilter<"NguoiDung"> | $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoListRelationFilter
    hoa_don_bans?: HoaDonBanListRelationFilter
  }

  export type NguoiDungOrderByWithRelationInput = {
    id?: SortOrder
    ten_dang_nhap?: SortOrder
    mat_khau?: SortOrder
    ho_ten?: SortOrder
    vai_tro?: SortOrder
    ngay_tao?: SortOrder
    gioi_tinh?: SortOrder
    email?: SortOrder
    so_dien_thoai?: SortOrder
    ngay_cap_nhat?: SortOrder
    id_mxh?: SortOrder
    loai_mxh?: SortOrder
    phieu_nhap_khos?: PhieuNhapKhoOrderByRelationAggregateInput
    hoa_don_bans?: HoaDonBanOrderByRelationAggregateInput
  }

  export type NguoiDungWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    ten_dang_nhap?: string
    AND?: NguoiDungWhereInput | NguoiDungWhereInput[]
    OR?: NguoiDungWhereInput[]
    NOT?: NguoiDungWhereInput | NguoiDungWhereInput[]
    mat_khau?: StringNullableFilter<"NguoiDung"> | string | null
    ho_ten?: StringNullableFilter<"NguoiDung"> | string | null
    vai_tro?: EnumVaiTroFilter<"NguoiDung"> | $Enums.VaiTro
    ngay_tao?: DateTimeFilter<"NguoiDung"> | Date | string
    gioi_tinh?: EnumisGenderNullableFilter<"NguoiDung"> | $Enums.isGender | null
    email?: StringNullableFilter<"NguoiDung"> | string | null
    so_dien_thoai?: StringNullableFilter<"NguoiDung"> | string | null
    ngay_cap_nhat?: DateTimeFilter<"NguoiDung"> | Date | string
    id_mxh?: StringNullableFilter<"NguoiDung"> | string | null
    loai_mxh?: EnumloaiXhNullableFilter<"NguoiDung"> | $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoListRelationFilter
    hoa_don_bans?: HoaDonBanListRelationFilter
  }, "id" | "ten_dang_nhap">

  export type NguoiDungOrderByWithAggregationInput = {
    id?: SortOrder
    ten_dang_nhap?: SortOrder
    mat_khau?: SortOrder
    ho_ten?: SortOrder
    vai_tro?: SortOrder
    ngay_tao?: SortOrder
    gioi_tinh?: SortOrder
    email?: SortOrder
    so_dien_thoai?: SortOrder
    ngay_cap_nhat?: SortOrder
    id_mxh?: SortOrder
    loai_mxh?: SortOrder
    _count?: NguoiDungCountOrderByAggregateInput
    _max?: NguoiDungMaxOrderByAggregateInput
    _min?: NguoiDungMinOrderByAggregateInput
  }

  export type NguoiDungScalarWhereWithAggregatesInput = {
    AND?: NguoiDungScalarWhereWithAggregatesInput | NguoiDungScalarWhereWithAggregatesInput[]
    OR?: NguoiDungScalarWhereWithAggregatesInput[]
    NOT?: NguoiDungScalarWhereWithAggregatesInput | NguoiDungScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"NguoiDung"> | string
    ten_dang_nhap?: StringWithAggregatesFilter<"NguoiDung"> | string
    mat_khau?: StringNullableWithAggregatesFilter<"NguoiDung"> | string | null
    ho_ten?: StringNullableWithAggregatesFilter<"NguoiDung"> | string | null
    vai_tro?: EnumVaiTroWithAggregatesFilter<"NguoiDung"> | $Enums.VaiTro
    ngay_tao?: DateTimeWithAggregatesFilter<"NguoiDung"> | Date | string
    gioi_tinh?: EnumisGenderNullableWithAggregatesFilter<"NguoiDung"> | $Enums.isGender | null
    email?: StringNullableWithAggregatesFilter<"NguoiDung"> | string | null
    so_dien_thoai?: StringNullableWithAggregatesFilter<"NguoiDung"> | string | null
    ngay_cap_nhat?: DateTimeWithAggregatesFilter<"NguoiDung"> | Date | string
    id_mxh?: StringNullableWithAggregatesFilter<"NguoiDung"> | string | null
    loai_mxh?: EnumloaiXhNullableWithAggregatesFilter<"NguoiDung"> | $Enums.loaiXh | null
  }

  export type NhaCungCapWhereInput = {
    AND?: NhaCungCapWhereInput | NhaCungCapWhereInput[]
    OR?: NhaCungCapWhereInput[]
    NOT?: NhaCungCapWhereInput | NhaCungCapWhereInput[]
    id?: StringFilter<"NhaCungCap"> | string
    ten_nha_cung_cap?: StringFilter<"NhaCungCap"> | string
    so_dien_thoai?: StringFilter<"NhaCungCap"> | string
    dia_chi?: StringFilter<"NhaCungCap"> | string
    tien_no?: FloatFilter<"NhaCungCap"> | number
    san_phams?: SanPhamListRelationFilter
    phieu_nhap_khos?: PhieuNhapKhoListRelationFilter
  }

  export type NhaCungCapOrderByWithRelationInput = {
    id?: SortOrder
    ten_nha_cung_cap?: SortOrder
    so_dien_thoai?: SortOrder
    dia_chi?: SortOrder
    tien_no?: SortOrder
    san_phams?: SanPhamOrderByRelationAggregateInput
    phieu_nhap_khos?: PhieuNhapKhoOrderByRelationAggregateInput
  }

  export type NhaCungCapWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: NhaCungCapWhereInput | NhaCungCapWhereInput[]
    OR?: NhaCungCapWhereInput[]
    NOT?: NhaCungCapWhereInput | NhaCungCapWhereInput[]
    ten_nha_cung_cap?: StringFilter<"NhaCungCap"> | string
    so_dien_thoai?: StringFilter<"NhaCungCap"> | string
    dia_chi?: StringFilter<"NhaCungCap"> | string
    tien_no?: FloatFilter<"NhaCungCap"> | number
    san_phams?: SanPhamListRelationFilter
    phieu_nhap_khos?: PhieuNhapKhoListRelationFilter
  }, "id">

  export type NhaCungCapOrderByWithAggregationInput = {
    id?: SortOrder
    ten_nha_cung_cap?: SortOrder
    so_dien_thoai?: SortOrder
    dia_chi?: SortOrder
    tien_no?: SortOrder
    _count?: NhaCungCapCountOrderByAggregateInput
    _avg?: NhaCungCapAvgOrderByAggregateInput
    _max?: NhaCungCapMaxOrderByAggregateInput
    _min?: NhaCungCapMinOrderByAggregateInput
    _sum?: NhaCungCapSumOrderByAggregateInput
  }

  export type NhaCungCapScalarWhereWithAggregatesInput = {
    AND?: NhaCungCapScalarWhereWithAggregatesInput | NhaCungCapScalarWhereWithAggregatesInput[]
    OR?: NhaCungCapScalarWhereWithAggregatesInput[]
    NOT?: NhaCungCapScalarWhereWithAggregatesInput | NhaCungCapScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"NhaCungCap"> | string
    ten_nha_cung_cap?: StringWithAggregatesFilter<"NhaCungCap"> | string
    so_dien_thoai?: StringWithAggregatesFilter<"NhaCungCap"> | string
    dia_chi?: StringWithAggregatesFilter<"NhaCungCap"> | string
    tien_no?: FloatWithAggregatesFilter<"NhaCungCap"> | number
  }

  export type PhieuNhapKhoWhereInput = {
    AND?: PhieuNhapKhoWhereInput | PhieuNhapKhoWhereInput[]
    OR?: PhieuNhapKhoWhereInput[]
    NOT?: PhieuNhapKhoWhereInput | PhieuNhapKhoWhereInput[]
    id?: StringFilter<"PhieuNhapKho"> | string
    id_nha_cung_cap?: StringFilter<"PhieuNhapKho"> | string
    id_nguoi_dung?: StringFilter<"PhieuNhapKho"> | string
    tong_tien?: FloatFilter<"PhieuNhapKho"> | number
    tien_da_tra?: FloatFilter<"PhieuNhapKho"> | number
    trang_thai?: StringFilter<"PhieuNhapKho"> | string
    ngay_tao?: DateTimeFilter<"PhieuNhapKho"> | Date | string
    nha_cung_cap?: XOR<NhaCungCapScalarRelationFilter, NhaCungCapWhereInput>
    nguoi_dung?: XOR<NguoiDungScalarRelationFilter, NguoiDungWhereInput>
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapListRelationFilter
  }

  export type PhieuNhapKhoOrderByWithRelationInput = {
    id?: SortOrder
    id_nha_cung_cap?: SortOrder
    id_nguoi_dung?: SortOrder
    tong_tien?: SortOrder
    tien_da_tra?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
    nha_cung_cap?: NhaCungCapOrderByWithRelationInput
    nguoi_dung?: NguoiDungOrderByWithRelationInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapOrderByRelationAggregateInput
  }

  export type PhieuNhapKhoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PhieuNhapKhoWhereInput | PhieuNhapKhoWhereInput[]
    OR?: PhieuNhapKhoWhereInput[]
    NOT?: PhieuNhapKhoWhereInput | PhieuNhapKhoWhereInput[]
    id_nha_cung_cap?: StringFilter<"PhieuNhapKho"> | string
    id_nguoi_dung?: StringFilter<"PhieuNhapKho"> | string
    tong_tien?: FloatFilter<"PhieuNhapKho"> | number
    tien_da_tra?: FloatFilter<"PhieuNhapKho"> | number
    trang_thai?: StringFilter<"PhieuNhapKho"> | string
    ngay_tao?: DateTimeFilter<"PhieuNhapKho"> | Date | string
    nha_cung_cap?: XOR<NhaCungCapScalarRelationFilter, NhaCungCapWhereInput>
    nguoi_dung?: XOR<NguoiDungScalarRelationFilter, NguoiDungWhereInput>
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapListRelationFilter
  }, "id">

  export type PhieuNhapKhoOrderByWithAggregationInput = {
    id?: SortOrder
    id_nha_cung_cap?: SortOrder
    id_nguoi_dung?: SortOrder
    tong_tien?: SortOrder
    tien_da_tra?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
    _count?: PhieuNhapKhoCountOrderByAggregateInput
    _avg?: PhieuNhapKhoAvgOrderByAggregateInput
    _max?: PhieuNhapKhoMaxOrderByAggregateInput
    _min?: PhieuNhapKhoMinOrderByAggregateInput
    _sum?: PhieuNhapKhoSumOrderByAggregateInput
  }

  export type PhieuNhapKhoScalarWhereWithAggregatesInput = {
    AND?: PhieuNhapKhoScalarWhereWithAggregatesInput | PhieuNhapKhoScalarWhereWithAggregatesInput[]
    OR?: PhieuNhapKhoScalarWhereWithAggregatesInput[]
    NOT?: PhieuNhapKhoScalarWhereWithAggregatesInput | PhieuNhapKhoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PhieuNhapKho"> | string
    id_nha_cung_cap?: StringWithAggregatesFilter<"PhieuNhapKho"> | string
    id_nguoi_dung?: StringWithAggregatesFilter<"PhieuNhapKho"> | string
    tong_tien?: FloatWithAggregatesFilter<"PhieuNhapKho"> | number
    tien_da_tra?: FloatWithAggregatesFilter<"PhieuNhapKho"> | number
    trang_thai?: StringWithAggregatesFilter<"PhieuNhapKho"> | string
    ngay_tao?: DateTimeWithAggregatesFilter<"PhieuNhapKho"> | Date | string
  }

  export type SanPhamWhereInput = {
    AND?: SanPhamWhereInput | SanPhamWhereInput[]
    OR?: SanPhamWhereInput[]
    NOT?: SanPhamWhereInput | SanPhamWhereInput[]
    id?: StringFilter<"SanPham"> | string
    ma_vach?: StringNullableFilter<"SanPham"> | string | null
    ten_san_pham?: StringFilter<"SanPham"> | string
    id_danh_muc?: StringFilter<"SanPham"> | string
    id_nha_cung_cap?: StringFilter<"SanPham"> | string
    don_vi_tinh?: StringFilter<"SanPham"> | string
    gia_nhap?: FloatFilter<"SanPham"> | number
    gia_ban?: FloatFilter<"SanPham"> | number
    so_luong_ton?: IntFilter<"SanPham"> | number
    ngay_tao?: DateTimeFilter<"SanPham"> | Date | string
    ngay_cap_nhat?: DateTimeNullableFilter<"SanPham"> | Date | string | null
    danh_muc?: XOR<DanhMucScalarRelationFilter, DanhMucWhereInput>
    nha_cung_cap?: XOR<NhaCungCapNullableScalarRelationFilter, NhaCungCapWhereInput> | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapListRelationFilter
    chi_tiet_hoa_dons?: ChiTietHoaDonListRelationFilter
  }

  export type SanPhamOrderByWithRelationInput = {
    id?: SortOrder
    ma_vach?: SortOrder
    ten_san_pham?: SortOrder
    id_danh_muc?: SortOrder
    id_nha_cung_cap?: SortOrder
    don_vi_tinh?: SortOrder
    gia_nhap?: SortOrder
    gia_ban?: SortOrder
    so_luong_ton?: SortOrder
    ngay_tao?: SortOrder
    ngay_cap_nhat?: SortOrder
    danh_muc?: DanhMucOrderByWithRelationInput
    nha_cung_cap?: NhaCungCapOrderByWithRelationInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapOrderByRelationAggregateInput
    chi_tiet_hoa_dons?: ChiTietHoaDonOrderByRelationAggregateInput
  }

  export type SanPhamWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    ma_vach?: string
    AND?: SanPhamWhereInput | SanPhamWhereInput[]
    OR?: SanPhamWhereInput[]
    NOT?: SanPhamWhereInput | SanPhamWhereInput[]
    ten_san_pham?: StringFilter<"SanPham"> | string
    id_danh_muc?: StringFilter<"SanPham"> | string
    id_nha_cung_cap?: StringFilter<"SanPham"> | string
    don_vi_tinh?: StringFilter<"SanPham"> | string
    gia_nhap?: FloatFilter<"SanPham"> | number
    gia_ban?: FloatFilter<"SanPham"> | number
    so_luong_ton?: IntFilter<"SanPham"> | number
    ngay_tao?: DateTimeFilter<"SanPham"> | Date | string
    ngay_cap_nhat?: DateTimeNullableFilter<"SanPham"> | Date | string | null
    danh_muc?: XOR<DanhMucScalarRelationFilter, DanhMucWhereInput>
    nha_cung_cap?: XOR<NhaCungCapNullableScalarRelationFilter, NhaCungCapWhereInput> | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapListRelationFilter
    chi_tiet_hoa_dons?: ChiTietHoaDonListRelationFilter
  }, "id" | "ma_vach">

  export type SanPhamOrderByWithAggregationInput = {
    id?: SortOrder
    ma_vach?: SortOrder
    ten_san_pham?: SortOrder
    id_danh_muc?: SortOrder
    id_nha_cung_cap?: SortOrder
    don_vi_tinh?: SortOrder
    gia_nhap?: SortOrder
    gia_ban?: SortOrder
    so_luong_ton?: SortOrder
    ngay_tao?: SortOrder
    ngay_cap_nhat?: SortOrder
    _count?: SanPhamCountOrderByAggregateInput
    _avg?: SanPhamAvgOrderByAggregateInput
    _max?: SanPhamMaxOrderByAggregateInput
    _min?: SanPhamMinOrderByAggregateInput
    _sum?: SanPhamSumOrderByAggregateInput
  }

  export type SanPhamScalarWhereWithAggregatesInput = {
    AND?: SanPhamScalarWhereWithAggregatesInput | SanPhamScalarWhereWithAggregatesInput[]
    OR?: SanPhamScalarWhereWithAggregatesInput[]
    NOT?: SanPhamScalarWhereWithAggregatesInput | SanPhamScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SanPham"> | string
    ma_vach?: StringNullableWithAggregatesFilter<"SanPham"> | string | null
    ten_san_pham?: StringWithAggregatesFilter<"SanPham"> | string
    id_danh_muc?: StringWithAggregatesFilter<"SanPham"> | string
    id_nha_cung_cap?: StringWithAggregatesFilter<"SanPham"> | string
    don_vi_tinh?: StringWithAggregatesFilter<"SanPham"> | string
    gia_nhap?: FloatWithAggregatesFilter<"SanPham"> | number
    gia_ban?: FloatWithAggregatesFilter<"SanPham"> | number
    so_luong_ton?: IntWithAggregatesFilter<"SanPham"> | number
    ngay_tao?: DateTimeWithAggregatesFilter<"SanPham"> | Date | string
    ngay_cap_nhat?: DateTimeNullableWithAggregatesFilter<"SanPham"> | Date | string | null
  }

  export type ChiTietHoaDonCreateInput = {
    id?: string
    so_luong: number
    gia_ban_thuc_te: number
    hoa_don_ban: HoaDonBanCreateNestedOneWithoutChi_tiet_hoa_donsInput
    san_pham: SanPhamCreateNestedOneWithoutChi_tiet_hoa_donsInput
  }

  export type ChiTietHoaDonUncheckedCreateInput = {
    id?: string
    id_hoa_don: string
    id_san_pham: string
    so_luong: number
    gia_ban_thuc_te: number
  }

  export type ChiTietHoaDonUpdateInput = {
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
    hoa_don_ban?: HoaDonBanUpdateOneRequiredWithoutChi_tiet_hoa_donsNestedInput
    san_pham?: SanPhamUpdateOneRequiredWithoutChi_tiet_hoa_donsNestedInput
  }

  export type ChiTietHoaDonUncheckedUpdateInput = {
    id_hoa_don?: StringFieldUpdateOperationsInput | string
    id_san_pham?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietHoaDonCreateManyInput = {
    id?: string
    id_hoa_don: string
    id_san_pham: string
    so_luong: number
    gia_ban_thuc_te: number
  }

  export type ChiTietHoaDonUpdateManyMutationInput = {
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietHoaDonUncheckedUpdateManyInput = {
    id_hoa_don?: StringFieldUpdateOperationsInput | string
    id_san_pham?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietPhieuNhapCreateInput = {
    id?: string
    so_luong: number
    gia_nhap_thuc_te: number
    phieu_nhap_kho: PhieuNhapKhoCreateNestedOneWithoutChi_tiet_phieu_nhapsInput
    san_pham: SanPhamCreateNestedOneWithoutChi_tiet_phieu_nhapsInput
  }

  export type ChiTietPhieuNhapUncheckedCreateInput = {
    id?: string
    id_phieu_nhap: string
    id_san_pham: string
    so_luong: number
    gia_nhap_thuc_te: number
  }

  export type ChiTietPhieuNhapUpdateInput = {
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
    phieu_nhap_kho?: PhieuNhapKhoUpdateOneRequiredWithoutChi_tiet_phieu_nhapsNestedInput
    san_pham?: SanPhamUpdateOneRequiredWithoutChi_tiet_phieu_nhapsNestedInput
  }

  export type ChiTietPhieuNhapUncheckedUpdateInput = {
    id_phieu_nhap?: StringFieldUpdateOperationsInput | string
    id_san_pham?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietPhieuNhapCreateManyInput = {
    id?: string
    id_phieu_nhap: string
    id_san_pham: string
    so_luong: number
    gia_nhap_thuc_te: number
  }

  export type ChiTietPhieuNhapUpdateManyMutationInput = {
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietPhieuNhapUncheckedUpdateManyInput = {
    id_phieu_nhap?: StringFieldUpdateOperationsInput | string
    id_san_pham?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type DanhMucCreateInput = {
    id?: string
    ten_danh_muc: string
    mo_ta?: string | null
    san_phams?: SanPhamCreateNestedManyWithoutDanh_mucInput
  }

  export type DanhMucUncheckedCreateInput = {
    id?: string
    ten_danh_muc: string
    mo_ta?: string | null
    san_phams?: SanPhamUncheckedCreateNestedManyWithoutDanh_mucInput
  }

  export type DanhMucUpdateInput = {
    ten_danh_muc?: StringFieldUpdateOperationsInput | string
    mo_ta?: NullableStringFieldUpdateOperationsInput | string | null
    san_phams?: SanPhamUpdateManyWithoutDanh_mucNestedInput
  }

  export type DanhMucUncheckedUpdateInput = {
    ten_danh_muc?: StringFieldUpdateOperationsInput | string
    mo_ta?: NullableStringFieldUpdateOperationsInput | string | null
    san_phams?: SanPhamUncheckedUpdateManyWithoutDanh_mucNestedInput
  }

  export type DanhMucCreateManyInput = {
    id?: string
    ten_danh_muc: string
    mo_ta?: string | null
  }

  export type DanhMucUpdateManyMutationInput = {
    ten_danh_muc?: StringFieldUpdateOperationsInput | string
    mo_ta?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DanhMucUncheckedUpdateManyInput = {
    ten_danh_muc?: StringFieldUpdateOperationsInput | string
    mo_ta?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HoaDonBanCreateInput = {
    id?: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
    nguoi_dung: NguoiDungCreateNestedOneWithoutHoa_don_bansInput
    khach_hang?: KhachHangCreateNestedOneWithoutHoa_don_bansInput
    chi_tiet_hoa_dons?: ChiTietHoaDonCreateNestedManyWithoutHoa_don_banInput
  }

  export type HoaDonBanUncheckedCreateInput = {
    id?: string
    id_nguoi_dung: string
    id_khach_hang: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedCreateNestedManyWithoutHoa_don_banInput
  }

  export type HoaDonBanUpdateInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    nguoi_dung?: NguoiDungUpdateOneRequiredWithoutHoa_don_bansNestedInput
    khach_hang?: KhachHangUpdateOneWithoutHoa_don_bansNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUpdateManyWithoutHoa_don_banNestedInput
  }

  export type HoaDonBanUncheckedUpdateInput = {
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    id_khach_hang?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedUpdateManyWithoutHoa_don_banNestedInput
  }

  export type HoaDonBanCreateManyInput = {
    id?: string
    id_nguoi_dung: string
    id_khach_hang: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
  }

  export type HoaDonBanUpdateManyMutationInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HoaDonBanUncheckedUpdateManyInput = {
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    id_khach_hang?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KhachHangCreateInput = {
    id?: string
    ten_khach_hang: string
    so_dien_thoai: string
    tien_no?: number
    diem_tich_luy?: number
    ngay_tao?: Date | string
    hoa_don_bans?: HoaDonBanCreateNestedManyWithoutKhach_hangInput
  }

  export type KhachHangUncheckedCreateInput = {
    id?: string
    ten_khach_hang: string
    so_dien_thoai: string
    tien_no?: number
    diem_tich_luy?: number
    ngay_tao?: Date | string
    hoa_don_bans?: HoaDonBanUncheckedCreateNestedManyWithoutKhach_hangInput
  }

  export type KhachHangUpdateInput = {
    ten_khach_hang?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    diem_tich_luy?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    hoa_don_bans?: HoaDonBanUpdateManyWithoutKhach_hangNestedInput
  }

  export type KhachHangUncheckedUpdateInput = {
    ten_khach_hang?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    diem_tich_luy?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    hoa_don_bans?: HoaDonBanUncheckedUpdateManyWithoutKhach_hangNestedInput
  }

  export type KhachHangCreateManyInput = {
    id?: string
    ten_khach_hang: string
    so_dien_thoai: string
    tien_no?: number
    diem_tich_luy?: number
    ngay_tao?: Date | string
  }

  export type KhachHangUpdateManyMutationInput = {
    ten_khach_hang?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    diem_tich_luy?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KhachHangUncheckedUpdateManyInput = {
    ten_khach_hang?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    diem_tich_luy?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NguoiDungCreateInput = {
    id?: string
    ten_dang_nhap: string
    mat_khau?: string | null
    ho_ten?: string | null
    vai_tro?: $Enums.VaiTro
    ngay_tao?: Date | string
    gioi_tinh?: $Enums.isGender | null
    email?: string | null
    so_dien_thoai?: string | null
    ngay_cap_nhat?: Date | string
    id_mxh?: string | null
    loai_mxh?: $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoCreateNestedManyWithoutNguoi_dungInput
    hoa_don_bans?: HoaDonBanCreateNestedManyWithoutNguoi_dungInput
  }

  export type NguoiDungUncheckedCreateInput = {
    id?: string
    ten_dang_nhap: string
    mat_khau?: string | null
    ho_ten?: string | null
    vai_tro?: $Enums.VaiTro
    ngay_tao?: Date | string
    gioi_tinh?: $Enums.isGender | null
    email?: string | null
    so_dien_thoai?: string | null
    ngay_cap_nhat?: Date | string
    id_mxh?: string | null
    loai_mxh?: $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoUncheckedCreateNestedManyWithoutNguoi_dungInput
    hoa_don_bans?: HoaDonBanUncheckedCreateNestedManyWithoutNguoi_dungInput
  }

  export type NguoiDungUpdateInput = {
    ten_dang_nhap?: StringFieldUpdateOperationsInput | string
    mat_khau?: NullableStringFieldUpdateOperationsInput | string | null
    ho_ten?: NullableStringFieldUpdateOperationsInput | string | null
    vai_tro?: EnumVaiTroFieldUpdateOperationsInput | $Enums.VaiTro
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    gioi_tinh?: NullableEnumisGenderFieldUpdateOperationsInput | $Enums.isGender | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    so_dien_thoai?: NullableStringFieldUpdateOperationsInput | string | null
    ngay_cap_nhat?: DateTimeFieldUpdateOperationsInput | Date | string
    id_mxh?: NullableStringFieldUpdateOperationsInput | string | null
    loai_mxh?: NullableEnumloaiXhFieldUpdateOperationsInput | $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoUpdateManyWithoutNguoi_dungNestedInput
    hoa_don_bans?: HoaDonBanUpdateManyWithoutNguoi_dungNestedInput
  }

  export type NguoiDungUncheckedUpdateInput = {
    ten_dang_nhap?: StringFieldUpdateOperationsInput | string
    mat_khau?: NullableStringFieldUpdateOperationsInput | string | null
    ho_ten?: NullableStringFieldUpdateOperationsInput | string | null
    vai_tro?: EnumVaiTroFieldUpdateOperationsInput | $Enums.VaiTro
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    gioi_tinh?: NullableEnumisGenderFieldUpdateOperationsInput | $Enums.isGender | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    so_dien_thoai?: NullableStringFieldUpdateOperationsInput | string | null
    ngay_cap_nhat?: DateTimeFieldUpdateOperationsInput | Date | string
    id_mxh?: NullableStringFieldUpdateOperationsInput | string | null
    loai_mxh?: NullableEnumloaiXhFieldUpdateOperationsInput | $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoUncheckedUpdateManyWithoutNguoi_dungNestedInput
    hoa_don_bans?: HoaDonBanUncheckedUpdateManyWithoutNguoi_dungNestedInput
  }

  export type NguoiDungCreateManyInput = {
    id?: string
    ten_dang_nhap: string
    mat_khau?: string | null
    ho_ten?: string | null
    vai_tro?: $Enums.VaiTro
    ngay_tao?: Date | string
    gioi_tinh?: $Enums.isGender | null
    email?: string | null
    so_dien_thoai?: string | null
    ngay_cap_nhat?: Date | string
    id_mxh?: string | null
    loai_mxh?: $Enums.loaiXh | null
  }

  export type NguoiDungUpdateManyMutationInput = {
    ten_dang_nhap?: StringFieldUpdateOperationsInput | string
    mat_khau?: NullableStringFieldUpdateOperationsInput | string | null
    ho_ten?: NullableStringFieldUpdateOperationsInput | string | null
    vai_tro?: EnumVaiTroFieldUpdateOperationsInput | $Enums.VaiTro
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    gioi_tinh?: NullableEnumisGenderFieldUpdateOperationsInput | $Enums.isGender | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    so_dien_thoai?: NullableStringFieldUpdateOperationsInput | string | null
    ngay_cap_nhat?: DateTimeFieldUpdateOperationsInput | Date | string
    id_mxh?: NullableStringFieldUpdateOperationsInput | string | null
    loai_mxh?: NullableEnumloaiXhFieldUpdateOperationsInput | $Enums.loaiXh | null
  }

  export type NguoiDungUncheckedUpdateManyInput = {
    ten_dang_nhap?: StringFieldUpdateOperationsInput | string
    mat_khau?: NullableStringFieldUpdateOperationsInput | string | null
    ho_ten?: NullableStringFieldUpdateOperationsInput | string | null
    vai_tro?: EnumVaiTroFieldUpdateOperationsInput | $Enums.VaiTro
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    gioi_tinh?: NullableEnumisGenderFieldUpdateOperationsInput | $Enums.isGender | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    so_dien_thoai?: NullableStringFieldUpdateOperationsInput | string | null
    ngay_cap_nhat?: DateTimeFieldUpdateOperationsInput | Date | string
    id_mxh?: NullableStringFieldUpdateOperationsInput | string | null
    loai_mxh?: NullableEnumloaiXhFieldUpdateOperationsInput | $Enums.loaiXh | null
  }

  export type NhaCungCapCreateInput = {
    id?: string
    ten_nha_cung_cap: string
    so_dien_thoai: string
    dia_chi: string
    tien_no?: number
    san_phams?: SanPhamCreateNestedManyWithoutNha_cung_capInput
    phieu_nhap_khos?: PhieuNhapKhoCreateNestedManyWithoutNha_cung_capInput
  }

  export type NhaCungCapUncheckedCreateInput = {
    id?: string
    ten_nha_cung_cap: string
    so_dien_thoai: string
    dia_chi: string
    tien_no?: number
    san_phams?: SanPhamUncheckedCreateNestedManyWithoutNha_cung_capInput
    phieu_nhap_khos?: PhieuNhapKhoUncheckedCreateNestedManyWithoutNha_cung_capInput
  }

  export type NhaCungCapUpdateInput = {
    ten_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    dia_chi?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    san_phams?: SanPhamUpdateManyWithoutNha_cung_capNestedInput
    phieu_nhap_khos?: PhieuNhapKhoUpdateManyWithoutNha_cung_capNestedInput
  }

  export type NhaCungCapUncheckedUpdateInput = {
    ten_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    dia_chi?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    san_phams?: SanPhamUncheckedUpdateManyWithoutNha_cung_capNestedInput
    phieu_nhap_khos?: PhieuNhapKhoUncheckedUpdateManyWithoutNha_cung_capNestedInput
  }

  export type NhaCungCapCreateManyInput = {
    id?: string
    ten_nha_cung_cap: string
    so_dien_thoai: string
    dia_chi: string
    tien_no?: number
  }

  export type NhaCungCapUpdateManyMutationInput = {
    ten_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    dia_chi?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
  }

  export type NhaCungCapUncheckedUpdateManyInput = {
    ten_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    dia_chi?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
  }

  export type PhieuNhapKhoCreateInput = {
    id?: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
    nha_cung_cap: NhaCungCapCreateNestedOneWithoutPhieu_nhap_khosInput
    nguoi_dung: NguoiDungCreateNestedOneWithoutPhieu_nhap_khosInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapCreateNestedManyWithoutPhieu_nhap_khoInput
  }

  export type PhieuNhapKhoUncheckedCreateInput = {
    id?: string
    id_nha_cung_cap: string
    id_nguoi_dung: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedCreateNestedManyWithoutPhieu_nhap_khoInput
  }

  export type PhieuNhapKhoUpdateInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    nha_cung_cap?: NhaCungCapUpdateOneRequiredWithoutPhieu_nhap_khosNestedInput
    nguoi_dung?: NguoiDungUpdateOneRequiredWithoutPhieu_nhap_khosNestedInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUpdateManyWithoutPhieu_nhap_khoNestedInput
  }

  export type PhieuNhapKhoUncheckedUpdateInput = {
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedUpdateManyWithoutPhieu_nhap_khoNestedInput
  }

  export type PhieuNhapKhoCreateManyInput = {
    id?: string
    id_nha_cung_cap: string
    id_nguoi_dung: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
  }

  export type PhieuNhapKhoUpdateManyMutationInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PhieuNhapKhoUncheckedUpdateManyInput = {
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SanPhamCreateInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    danh_muc: DanhMucCreateNestedOneWithoutSan_phamsInput
    nha_cung_cap?: NhaCungCapCreateNestedOneWithoutSan_phamsInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapCreateNestedManyWithoutSan_phamInput
    chi_tiet_hoa_dons?: ChiTietHoaDonCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamUncheckedCreateInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    id_danh_muc: string
    id_nha_cung_cap: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedCreateNestedManyWithoutSan_phamInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamUpdateInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    danh_muc?: DanhMucUpdateOneRequiredWithoutSan_phamsNestedInput
    nha_cung_cap?: NhaCungCapUpdateOneWithoutSan_phamsNestedInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUpdateManyWithoutSan_phamNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUpdateManyWithoutSan_phamNestedInput
  }

  export type SanPhamUncheckedUpdateInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    id_danh_muc?: StringFieldUpdateOperationsInput | string
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedUpdateManyWithoutSan_phamNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedUpdateManyWithoutSan_phamNestedInput
  }

  export type SanPhamCreateManyInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    id_danh_muc: string
    id_nha_cung_cap: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
  }

  export type SanPhamUpdateManyMutationInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SanPhamUncheckedUpdateManyInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    id_danh_muc?: StringFieldUpdateOperationsInput | string
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type HoaDonBanScalarRelationFilter = {
    is?: HoaDonBanWhereInput
    isNot?: HoaDonBanWhereInput
  }

  export type SanPhamScalarRelationFilter = {
    is?: SanPhamWhereInput
    isNot?: SanPhamWhereInput
  }

  export type ChiTietHoaDonCountOrderByAggregateInput = {
    id?: SortOrder
    id_hoa_don?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_ban_thuc_te?: SortOrder
  }

  export type ChiTietHoaDonAvgOrderByAggregateInput = {
    so_luong?: SortOrder
    gia_ban_thuc_te?: SortOrder
  }

  export type ChiTietHoaDonMaxOrderByAggregateInput = {
    id?: SortOrder
    id_hoa_don?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_ban_thuc_te?: SortOrder
  }

  export type ChiTietHoaDonMinOrderByAggregateInput = {
    id?: SortOrder
    id_hoa_don?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_ban_thuc_te?: SortOrder
  }

  export type ChiTietHoaDonSumOrderByAggregateInput = {
    so_luong?: SortOrder
    gia_ban_thuc_te?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type PhieuNhapKhoScalarRelationFilter = {
    is?: PhieuNhapKhoWhereInput
    isNot?: PhieuNhapKhoWhereInput
  }

  export type ChiTietPhieuNhapCountOrderByAggregateInput = {
    id?: SortOrder
    id_phieu_nhap?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_nhap_thuc_te?: SortOrder
  }

  export type ChiTietPhieuNhapAvgOrderByAggregateInput = {
    so_luong?: SortOrder
    gia_nhap_thuc_te?: SortOrder
  }

  export type ChiTietPhieuNhapMaxOrderByAggregateInput = {
    id?: SortOrder
    id_phieu_nhap?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_nhap_thuc_te?: SortOrder
  }

  export type ChiTietPhieuNhapMinOrderByAggregateInput = {
    id?: SortOrder
    id_phieu_nhap?: SortOrder
    id_san_pham?: SortOrder
    so_luong?: SortOrder
    gia_nhap_thuc_te?: SortOrder
  }

  export type ChiTietPhieuNhapSumOrderByAggregateInput = {
    so_luong?: SortOrder
    gia_nhap_thuc_te?: SortOrder
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
    isSet?: boolean
  }

  export type SanPhamListRelationFilter = {
    every?: SanPhamWhereInput
    some?: SanPhamWhereInput
    none?: SanPhamWhereInput
  }

  export type SanPhamOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DanhMucCountOrderByAggregateInput = {
    id?: SortOrder
    ten_danh_muc?: SortOrder
    mo_ta?: SortOrder
  }

  export type DanhMucMaxOrderByAggregateInput = {
    id?: SortOrder
    ten_danh_muc?: SortOrder
    mo_ta?: SortOrder
  }

  export type DanhMucMinOrderByAggregateInput = {
    id?: SortOrder
    ten_danh_muc?: SortOrder
    mo_ta?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NguoiDungScalarRelationFilter = {
    is?: NguoiDungWhereInput
    isNot?: NguoiDungWhereInput
  }

  export type KhachHangNullableScalarRelationFilter = {
    is?: KhachHangWhereInput | null
    isNot?: KhachHangWhereInput | null
  }

  export type ChiTietHoaDonListRelationFilter = {
    every?: ChiTietHoaDonWhereInput
    some?: ChiTietHoaDonWhereInput
    none?: ChiTietHoaDonWhereInput
  }

  export type ChiTietHoaDonOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type HoaDonBanCountOrderByAggregateInput = {
    id?: SortOrder
    id_nguoi_dung?: SortOrder
    id_khach_hang?: SortOrder
    tong_tien?: SortOrder
    tien_khach_dua?: SortOrder
    phuong_thuc_thanh_toan?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
  }

  export type HoaDonBanAvgOrderByAggregateInput = {
    tong_tien?: SortOrder
    tien_khach_dua?: SortOrder
  }

  export type HoaDonBanMaxOrderByAggregateInput = {
    id?: SortOrder
    id_nguoi_dung?: SortOrder
    id_khach_hang?: SortOrder
    tong_tien?: SortOrder
    tien_khach_dua?: SortOrder
    phuong_thuc_thanh_toan?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
  }

  export type HoaDonBanMinOrderByAggregateInput = {
    id?: SortOrder
    id_nguoi_dung?: SortOrder
    id_khach_hang?: SortOrder
    tong_tien?: SortOrder
    tien_khach_dua?: SortOrder
    phuong_thuc_thanh_toan?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
  }

  export type HoaDonBanSumOrderByAggregateInput = {
    tong_tien?: SortOrder
    tien_khach_dua?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type HoaDonBanListRelationFilter = {
    every?: HoaDonBanWhereInput
    some?: HoaDonBanWhereInput
    none?: HoaDonBanWhereInput
  }

  export type HoaDonBanOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type KhachHangCountOrderByAggregateInput = {
    id?: SortOrder
    ten_khach_hang?: SortOrder
    so_dien_thoai?: SortOrder
    tien_no?: SortOrder
    diem_tich_luy?: SortOrder
    ngay_tao?: SortOrder
  }

  export type KhachHangAvgOrderByAggregateInput = {
    tien_no?: SortOrder
    diem_tich_luy?: SortOrder
  }

  export type KhachHangMaxOrderByAggregateInput = {
    id?: SortOrder
    ten_khach_hang?: SortOrder
    so_dien_thoai?: SortOrder
    tien_no?: SortOrder
    diem_tich_luy?: SortOrder
    ngay_tao?: SortOrder
  }

  export type KhachHangMinOrderByAggregateInput = {
    id?: SortOrder
    ten_khach_hang?: SortOrder
    so_dien_thoai?: SortOrder
    tien_no?: SortOrder
    diem_tich_luy?: SortOrder
    ngay_tao?: SortOrder
  }

  export type KhachHangSumOrderByAggregateInput = {
    tien_no?: SortOrder
    diem_tich_luy?: SortOrder
  }

  export type EnumVaiTroFilter<$PrismaModel = never> = {
    equals?: $Enums.VaiTro | EnumVaiTroFieldRefInput<$PrismaModel>
    in?: $Enums.VaiTro[] | ListEnumVaiTroFieldRefInput<$PrismaModel>
    notIn?: $Enums.VaiTro[] | ListEnumVaiTroFieldRefInput<$PrismaModel>
    not?: NestedEnumVaiTroFilter<$PrismaModel> | $Enums.VaiTro
  }

  export type EnumisGenderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.isGender | EnumisGenderFieldRefInput<$PrismaModel> | null
    in?: $Enums.isGender[] | ListEnumisGenderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.isGender[] | ListEnumisGenderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumisGenderNullableFilter<$PrismaModel> | $Enums.isGender | null
    isSet?: boolean
  }

  export type EnumloaiXhNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.loaiXh | EnumloaiXhFieldRefInput<$PrismaModel> | null
    in?: $Enums.loaiXh[] | ListEnumloaiXhFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.loaiXh[] | ListEnumloaiXhFieldRefInput<$PrismaModel> | null
    not?: NestedEnumloaiXhNullableFilter<$PrismaModel> | $Enums.loaiXh | null
    isSet?: boolean
  }

  export type PhieuNhapKhoListRelationFilter = {
    every?: PhieuNhapKhoWhereInput
    some?: PhieuNhapKhoWhereInput
    none?: PhieuNhapKhoWhereInput
  }

  export type PhieuNhapKhoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NguoiDungCountOrderByAggregateInput = {
    id?: SortOrder
    ten_dang_nhap?: SortOrder
    mat_khau?: SortOrder
    ho_ten?: SortOrder
    vai_tro?: SortOrder
    ngay_tao?: SortOrder
    gioi_tinh?: SortOrder
    email?: SortOrder
    so_dien_thoai?: SortOrder
    ngay_cap_nhat?: SortOrder
    id_mxh?: SortOrder
    loai_mxh?: SortOrder
  }

  export type NguoiDungMaxOrderByAggregateInput = {
    id?: SortOrder
    ten_dang_nhap?: SortOrder
    mat_khau?: SortOrder
    ho_ten?: SortOrder
    vai_tro?: SortOrder
    ngay_tao?: SortOrder
    gioi_tinh?: SortOrder
    email?: SortOrder
    so_dien_thoai?: SortOrder
    ngay_cap_nhat?: SortOrder
    id_mxh?: SortOrder
    loai_mxh?: SortOrder
  }

  export type NguoiDungMinOrderByAggregateInput = {
    id?: SortOrder
    ten_dang_nhap?: SortOrder
    mat_khau?: SortOrder
    ho_ten?: SortOrder
    vai_tro?: SortOrder
    ngay_tao?: SortOrder
    gioi_tinh?: SortOrder
    email?: SortOrder
    so_dien_thoai?: SortOrder
    ngay_cap_nhat?: SortOrder
    id_mxh?: SortOrder
    loai_mxh?: SortOrder
  }

  export type EnumVaiTroWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VaiTro | EnumVaiTroFieldRefInput<$PrismaModel>
    in?: $Enums.VaiTro[] | ListEnumVaiTroFieldRefInput<$PrismaModel>
    notIn?: $Enums.VaiTro[] | ListEnumVaiTroFieldRefInput<$PrismaModel>
    not?: NestedEnumVaiTroWithAggregatesFilter<$PrismaModel> | $Enums.VaiTro
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVaiTroFilter<$PrismaModel>
    _max?: NestedEnumVaiTroFilter<$PrismaModel>
  }

  export type EnumisGenderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.isGender | EnumisGenderFieldRefInput<$PrismaModel> | null
    in?: $Enums.isGender[] | ListEnumisGenderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.isGender[] | ListEnumisGenderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumisGenderNullableWithAggregatesFilter<$PrismaModel> | $Enums.isGender | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumisGenderNullableFilter<$PrismaModel>
    _max?: NestedEnumisGenderNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type EnumloaiXhNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.loaiXh | EnumloaiXhFieldRefInput<$PrismaModel> | null
    in?: $Enums.loaiXh[] | ListEnumloaiXhFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.loaiXh[] | ListEnumloaiXhFieldRefInput<$PrismaModel> | null
    not?: NestedEnumloaiXhNullableWithAggregatesFilter<$PrismaModel> | $Enums.loaiXh | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumloaiXhNullableFilter<$PrismaModel>
    _max?: NestedEnumloaiXhNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type NhaCungCapCountOrderByAggregateInput = {
    id?: SortOrder
    ten_nha_cung_cap?: SortOrder
    so_dien_thoai?: SortOrder
    dia_chi?: SortOrder
    tien_no?: SortOrder
  }

  export type NhaCungCapAvgOrderByAggregateInput = {
    tien_no?: SortOrder
  }

  export type NhaCungCapMaxOrderByAggregateInput = {
    id?: SortOrder
    ten_nha_cung_cap?: SortOrder
    so_dien_thoai?: SortOrder
    dia_chi?: SortOrder
    tien_no?: SortOrder
  }

  export type NhaCungCapMinOrderByAggregateInput = {
    id?: SortOrder
    ten_nha_cung_cap?: SortOrder
    so_dien_thoai?: SortOrder
    dia_chi?: SortOrder
    tien_no?: SortOrder
  }

  export type NhaCungCapSumOrderByAggregateInput = {
    tien_no?: SortOrder
  }

  export type NhaCungCapScalarRelationFilter = {
    is?: NhaCungCapWhereInput
    isNot?: NhaCungCapWhereInput
  }

  export type ChiTietPhieuNhapListRelationFilter = {
    every?: ChiTietPhieuNhapWhereInput
    some?: ChiTietPhieuNhapWhereInput
    none?: ChiTietPhieuNhapWhereInput
  }

  export type ChiTietPhieuNhapOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PhieuNhapKhoCountOrderByAggregateInput = {
    id?: SortOrder
    id_nha_cung_cap?: SortOrder
    id_nguoi_dung?: SortOrder
    tong_tien?: SortOrder
    tien_da_tra?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
  }

  export type PhieuNhapKhoAvgOrderByAggregateInput = {
    tong_tien?: SortOrder
    tien_da_tra?: SortOrder
  }

  export type PhieuNhapKhoMaxOrderByAggregateInput = {
    id?: SortOrder
    id_nha_cung_cap?: SortOrder
    id_nguoi_dung?: SortOrder
    tong_tien?: SortOrder
    tien_da_tra?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
  }

  export type PhieuNhapKhoMinOrderByAggregateInput = {
    id?: SortOrder
    id_nha_cung_cap?: SortOrder
    id_nguoi_dung?: SortOrder
    tong_tien?: SortOrder
    tien_da_tra?: SortOrder
    trang_thai?: SortOrder
    ngay_tao?: SortOrder
  }

  export type PhieuNhapKhoSumOrderByAggregateInput = {
    tong_tien?: SortOrder
    tien_da_tra?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
    isSet?: boolean
  }

  export type DanhMucScalarRelationFilter = {
    is?: DanhMucWhereInput
    isNot?: DanhMucWhereInput
  }

  export type NhaCungCapNullableScalarRelationFilter = {
    is?: NhaCungCapWhereInput | null
    isNot?: NhaCungCapWhereInput | null
  }

  export type SanPhamCountOrderByAggregateInput = {
    id?: SortOrder
    ma_vach?: SortOrder
    ten_san_pham?: SortOrder
    id_danh_muc?: SortOrder
    id_nha_cung_cap?: SortOrder
    don_vi_tinh?: SortOrder
    gia_nhap?: SortOrder
    gia_ban?: SortOrder
    so_luong_ton?: SortOrder
    ngay_tao?: SortOrder
    ngay_cap_nhat?: SortOrder
  }

  export type SanPhamAvgOrderByAggregateInput = {
    gia_nhap?: SortOrder
    gia_ban?: SortOrder
    so_luong_ton?: SortOrder
  }

  export type SanPhamMaxOrderByAggregateInput = {
    id?: SortOrder
    ma_vach?: SortOrder
    ten_san_pham?: SortOrder
    id_danh_muc?: SortOrder
    id_nha_cung_cap?: SortOrder
    don_vi_tinh?: SortOrder
    gia_nhap?: SortOrder
    gia_ban?: SortOrder
    so_luong_ton?: SortOrder
    ngay_tao?: SortOrder
    ngay_cap_nhat?: SortOrder
  }

  export type SanPhamMinOrderByAggregateInput = {
    id?: SortOrder
    ma_vach?: SortOrder
    ten_san_pham?: SortOrder
    id_danh_muc?: SortOrder
    id_nha_cung_cap?: SortOrder
    don_vi_tinh?: SortOrder
    gia_nhap?: SortOrder
    gia_ban?: SortOrder
    so_luong_ton?: SortOrder
    ngay_tao?: SortOrder
    ngay_cap_nhat?: SortOrder
  }

  export type SanPhamSumOrderByAggregateInput = {
    gia_nhap?: SortOrder
    gia_ban?: SortOrder
    so_luong_ton?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type HoaDonBanCreateNestedOneWithoutChi_tiet_hoa_donsInput = {
    create?: XOR<HoaDonBanCreateWithoutChi_tiet_hoa_donsInput, HoaDonBanUncheckedCreateWithoutChi_tiet_hoa_donsInput>
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutChi_tiet_hoa_donsInput
    connect?: HoaDonBanWhereUniqueInput
  }

  export type SanPhamCreateNestedOneWithoutChi_tiet_hoa_donsInput = {
    create?: XOR<SanPhamCreateWithoutChi_tiet_hoa_donsInput, SanPhamUncheckedCreateWithoutChi_tiet_hoa_donsInput>
    connectOrCreate?: SanPhamCreateOrConnectWithoutChi_tiet_hoa_donsInput
    connect?: SanPhamWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type HoaDonBanUpdateOneRequiredWithoutChi_tiet_hoa_donsNestedInput = {
    create?: XOR<HoaDonBanCreateWithoutChi_tiet_hoa_donsInput, HoaDonBanUncheckedCreateWithoutChi_tiet_hoa_donsInput>
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutChi_tiet_hoa_donsInput
    upsert?: HoaDonBanUpsertWithoutChi_tiet_hoa_donsInput
    connect?: HoaDonBanWhereUniqueInput
    update?: XOR<XOR<HoaDonBanUpdateToOneWithWhereWithoutChi_tiet_hoa_donsInput, HoaDonBanUpdateWithoutChi_tiet_hoa_donsInput>, HoaDonBanUncheckedUpdateWithoutChi_tiet_hoa_donsInput>
  }

  export type SanPhamUpdateOneRequiredWithoutChi_tiet_hoa_donsNestedInput = {
    create?: XOR<SanPhamCreateWithoutChi_tiet_hoa_donsInput, SanPhamUncheckedCreateWithoutChi_tiet_hoa_donsInput>
    connectOrCreate?: SanPhamCreateOrConnectWithoutChi_tiet_hoa_donsInput
    upsert?: SanPhamUpsertWithoutChi_tiet_hoa_donsInput
    connect?: SanPhamWhereUniqueInput
    update?: XOR<XOR<SanPhamUpdateToOneWithWhereWithoutChi_tiet_hoa_donsInput, SanPhamUpdateWithoutChi_tiet_hoa_donsInput>, SanPhamUncheckedUpdateWithoutChi_tiet_hoa_donsInput>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type PhieuNhapKhoCreateNestedOneWithoutChi_tiet_phieu_nhapsInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutChi_tiet_phieu_nhapsInput, PhieuNhapKhoUncheckedCreateWithoutChi_tiet_phieu_nhapsInput>
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutChi_tiet_phieu_nhapsInput
    connect?: PhieuNhapKhoWhereUniqueInput
  }

  export type SanPhamCreateNestedOneWithoutChi_tiet_phieu_nhapsInput = {
    create?: XOR<SanPhamCreateWithoutChi_tiet_phieu_nhapsInput, SanPhamUncheckedCreateWithoutChi_tiet_phieu_nhapsInput>
    connectOrCreate?: SanPhamCreateOrConnectWithoutChi_tiet_phieu_nhapsInput
    connect?: SanPhamWhereUniqueInput
  }

  export type PhieuNhapKhoUpdateOneRequiredWithoutChi_tiet_phieu_nhapsNestedInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutChi_tiet_phieu_nhapsInput, PhieuNhapKhoUncheckedCreateWithoutChi_tiet_phieu_nhapsInput>
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutChi_tiet_phieu_nhapsInput
    upsert?: PhieuNhapKhoUpsertWithoutChi_tiet_phieu_nhapsInput
    connect?: PhieuNhapKhoWhereUniqueInput
    update?: XOR<XOR<PhieuNhapKhoUpdateToOneWithWhereWithoutChi_tiet_phieu_nhapsInput, PhieuNhapKhoUpdateWithoutChi_tiet_phieu_nhapsInput>, PhieuNhapKhoUncheckedUpdateWithoutChi_tiet_phieu_nhapsInput>
  }

  export type SanPhamUpdateOneRequiredWithoutChi_tiet_phieu_nhapsNestedInput = {
    create?: XOR<SanPhamCreateWithoutChi_tiet_phieu_nhapsInput, SanPhamUncheckedCreateWithoutChi_tiet_phieu_nhapsInput>
    connectOrCreate?: SanPhamCreateOrConnectWithoutChi_tiet_phieu_nhapsInput
    upsert?: SanPhamUpsertWithoutChi_tiet_phieu_nhapsInput
    connect?: SanPhamWhereUniqueInput
    update?: XOR<XOR<SanPhamUpdateToOneWithWhereWithoutChi_tiet_phieu_nhapsInput, SanPhamUpdateWithoutChi_tiet_phieu_nhapsInput>, SanPhamUncheckedUpdateWithoutChi_tiet_phieu_nhapsInput>
  }

  export type SanPhamCreateNestedManyWithoutDanh_mucInput = {
    create?: XOR<SanPhamCreateWithoutDanh_mucInput, SanPhamUncheckedCreateWithoutDanh_mucInput> | SanPhamCreateWithoutDanh_mucInput[] | SanPhamUncheckedCreateWithoutDanh_mucInput[]
    connectOrCreate?: SanPhamCreateOrConnectWithoutDanh_mucInput | SanPhamCreateOrConnectWithoutDanh_mucInput[]
    createMany?: SanPhamCreateManyDanh_mucInputEnvelope
    connect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
  }

  export type SanPhamUncheckedCreateNestedManyWithoutDanh_mucInput = {
    create?: XOR<SanPhamCreateWithoutDanh_mucInput, SanPhamUncheckedCreateWithoutDanh_mucInput> | SanPhamCreateWithoutDanh_mucInput[] | SanPhamUncheckedCreateWithoutDanh_mucInput[]
    connectOrCreate?: SanPhamCreateOrConnectWithoutDanh_mucInput | SanPhamCreateOrConnectWithoutDanh_mucInput[]
    createMany?: SanPhamCreateManyDanh_mucInputEnvelope
    connect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
    unset?: boolean
  }

  export type SanPhamUpdateManyWithoutDanh_mucNestedInput = {
    create?: XOR<SanPhamCreateWithoutDanh_mucInput, SanPhamUncheckedCreateWithoutDanh_mucInput> | SanPhamCreateWithoutDanh_mucInput[] | SanPhamUncheckedCreateWithoutDanh_mucInput[]
    connectOrCreate?: SanPhamCreateOrConnectWithoutDanh_mucInput | SanPhamCreateOrConnectWithoutDanh_mucInput[]
    upsert?: SanPhamUpsertWithWhereUniqueWithoutDanh_mucInput | SanPhamUpsertWithWhereUniqueWithoutDanh_mucInput[]
    createMany?: SanPhamCreateManyDanh_mucInputEnvelope
    set?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    disconnect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    delete?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    connect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    update?: SanPhamUpdateWithWhereUniqueWithoutDanh_mucInput | SanPhamUpdateWithWhereUniqueWithoutDanh_mucInput[]
    updateMany?: SanPhamUpdateManyWithWhereWithoutDanh_mucInput | SanPhamUpdateManyWithWhereWithoutDanh_mucInput[]
    deleteMany?: SanPhamScalarWhereInput | SanPhamScalarWhereInput[]
  }

  export type SanPhamUncheckedUpdateManyWithoutDanh_mucNestedInput = {
    create?: XOR<SanPhamCreateWithoutDanh_mucInput, SanPhamUncheckedCreateWithoutDanh_mucInput> | SanPhamCreateWithoutDanh_mucInput[] | SanPhamUncheckedCreateWithoutDanh_mucInput[]
    connectOrCreate?: SanPhamCreateOrConnectWithoutDanh_mucInput | SanPhamCreateOrConnectWithoutDanh_mucInput[]
    upsert?: SanPhamUpsertWithWhereUniqueWithoutDanh_mucInput | SanPhamUpsertWithWhereUniqueWithoutDanh_mucInput[]
    createMany?: SanPhamCreateManyDanh_mucInputEnvelope
    set?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    disconnect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    delete?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    connect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    update?: SanPhamUpdateWithWhereUniqueWithoutDanh_mucInput | SanPhamUpdateWithWhereUniqueWithoutDanh_mucInput[]
    updateMany?: SanPhamUpdateManyWithWhereWithoutDanh_mucInput | SanPhamUpdateManyWithWhereWithoutDanh_mucInput[]
    deleteMany?: SanPhamScalarWhereInput | SanPhamScalarWhereInput[]
  }

  export type NguoiDungCreateNestedOneWithoutHoa_don_bansInput = {
    create?: XOR<NguoiDungCreateWithoutHoa_don_bansInput, NguoiDungUncheckedCreateWithoutHoa_don_bansInput>
    connectOrCreate?: NguoiDungCreateOrConnectWithoutHoa_don_bansInput
    connect?: NguoiDungWhereUniqueInput
  }

  export type KhachHangCreateNestedOneWithoutHoa_don_bansInput = {
    create?: XOR<KhachHangCreateWithoutHoa_don_bansInput, KhachHangUncheckedCreateWithoutHoa_don_bansInput>
    connectOrCreate?: KhachHangCreateOrConnectWithoutHoa_don_bansInput
    connect?: KhachHangWhereUniqueInput
  }

  export type ChiTietHoaDonCreateNestedManyWithoutHoa_don_banInput = {
    create?: XOR<ChiTietHoaDonCreateWithoutHoa_don_banInput, ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput> | ChiTietHoaDonCreateWithoutHoa_don_banInput[] | ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput[]
    connectOrCreate?: ChiTietHoaDonCreateOrConnectWithoutHoa_don_banInput | ChiTietHoaDonCreateOrConnectWithoutHoa_don_banInput[]
    createMany?: ChiTietHoaDonCreateManyHoa_don_banInputEnvelope
    connect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
  }

  export type ChiTietHoaDonUncheckedCreateNestedManyWithoutHoa_don_banInput = {
    create?: XOR<ChiTietHoaDonCreateWithoutHoa_don_banInput, ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput> | ChiTietHoaDonCreateWithoutHoa_don_banInput[] | ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput[]
    connectOrCreate?: ChiTietHoaDonCreateOrConnectWithoutHoa_don_banInput | ChiTietHoaDonCreateOrConnectWithoutHoa_don_banInput[]
    createMany?: ChiTietHoaDonCreateManyHoa_don_banInputEnvelope
    connect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NguoiDungUpdateOneRequiredWithoutHoa_don_bansNestedInput = {
    create?: XOR<NguoiDungCreateWithoutHoa_don_bansInput, NguoiDungUncheckedCreateWithoutHoa_don_bansInput>
    connectOrCreate?: NguoiDungCreateOrConnectWithoutHoa_don_bansInput
    upsert?: NguoiDungUpsertWithoutHoa_don_bansInput
    connect?: NguoiDungWhereUniqueInput
    update?: XOR<XOR<NguoiDungUpdateToOneWithWhereWithoutHoa_don_bansInput, NguoiDungUpdateWithoutHoa_don_bansInput>, NguoiDungUncheckedUpdateWithoutHoa_don_bansInput>
  }

  export type KhachHangUpdateOneWithoutHoa_don_bansNestedInput = {
    create?: XOR<KhachHangCreateWithoutHoa_don_bansInput, KhachHangUncheckedCreateWithoutHoa_don_bansInput>
    connectOrCreate?: KhachHangCreateOrConnectWithoutHoa_don_bansInput
    upsert?: KhachHangUpsertWithoutHoa_don_bansInput
    disconnect?: boolean
    delete?: KhachHangWhereInput | boolean
    connect?: KhachHangWhereUniqueInput
    update?: XOR<XOR<KhachHangUpdateToOneWithWhereWithoutHoa_don_bansInput, KhachHangUpdateWithoutHoa_don_bansInput>, KhachHangUncheckedUpdateWithoutHoa_don_bansInput>
  }

  export type ChiTietHoaDonUpdateManyWithoutHoa_don_banNestedInput = {
    create?: XOR<ChiTietHoaDonCreateWithoutHoa_don_banInput, ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput> | ChiTietHoaDonCreateWithoutHoa_don_banInput[] | ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput[]
    connectOrCreate?: ChiTietHoaDonCreateOrConnectWithoutHoa_don_banInput | ChiTietHoaDonCreateOrConnectWithoutHoa_don_banInput[]
    upsert?: ChiTietHoaDonUpsertWithWhereUniqueWithoutHoa_don_banInput | ChiTietHoaDonUpsertWithWhereUniqueWithoutHoa_don_banInput[]
    createMany?: ChiTietHoaDonCreateManyHoa_don_banInputEnvelope
    set?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    disconnect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    delete?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    connect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    update?: ChiTietHoaDonUpdateWithWhereUniqueWithoutHoa_don_banInput | ChiTietHoaDonUpdateWithWhereUniqueWithoutHoa_don_banInput[]
    updateMany?: ChiTietHoaDonUpdateManyWithWhereWithoutHoa_don_banInput | ChiTietHoaDonUpdateManyWithWhereWithoutHoa_don_banInput[]
    deleteMany?: ChiTietHoaDonScalarWhereInput | ChiTietHoaDonScalarWhereInput[]
  }

  export type ChiTietHoaDonUncheckedUpdateManyWithoutHoa_don_banNestedInput = {
    create?: XOR<ChiTietHoaDonCreateWithoutHoa_don_banInput, ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput> | ChiTietHoaDonCreateWithoutHoa_don_banInput[] | ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput[]
    connectOrCreate?: ChiTietHoaDonCreateOrConnectWithoutHoa_don_banInput | ChiTietHoaDonCreateOrConnectWithoutHoa_don_banInput[]
    upsert?: ChiTietHoaDonUpsertWithWhereUniqueWithoutHoa_don_banInput | ChiTietHoaDonUpsertWithWhereUniqueWithoutHoa_don_banInput[]
    createMany?: ChiTietHoaDonCreateManyHoa_don_banInputEnvelope
    set?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    disconnect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    delete?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    connect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    update?: ChiTietHoaDonUpdateWithWhereUniqueWithoutHoa_don_banInput | ChiTietHoaDonUpdateWithWhereUniqueWithoutHoa_don_banInput[]
    updateMany?: ChiTietHoaDonUpdateManyWithWhereWithoutHoa_don_banInput | ChiTietHoaDonUpdateManyWithWhereWithoutHoa_don_banInput[]
    deleteMany?: ChiTietHoaDonScalarWhereInput | ChiTietHoaDonScalarWhereInput[]
  }

  export type HoaDonBanCreateNestedManyWithoutKhach_hangInput = {
    create?: XOR<HoaDonBanCreateWithoutKhach_hangInput, HoaDonBanUncheckedCreateWithoutKhach_hangInput> | HoaDonBanCreateWithoutKhach_hangInput[] | HoaDonBanUncheckedCreateWithoutKhach_hangInput[]
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutKhach_hangInput | HoaDonBanCreateOrConnectWithoutKhach_hangInput[]
    createMany?: HoaDonBanCreateManyKhach_hangInputEnvelope
    connect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
  }

  export type HoaDonBanUncheckedCreateNestedManyWithoutKhach_hangInput = {
    create?: XOR<HoaDonBanCreateWithoutKhach_hangInput, HoaDonBanUncheckedCreateWithoutKhach_hangInput> | HoaDonBanCreateWithoutKhach_hangInput[] | HoaDonBanUncheckedCreateWithoutKhach_hangInput[]
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutKhach_hangInput | HoaDonBanCreateOrConnectWithoutKhach_hangInput[]
    createMany?: HoaDonBanCreateManyKhach_hangInputEnvelope
    connect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
  }

  export type HoaDonBanUpdateManyWithoutKhach_hangNestedInput = {
    create?: XOR<HoaDonBanCreateWithoutKhach_hangInput, HoaDonBanUncheckedCreateWithoutKhach_hangInput> | HoaDonBanCreateWithoutKhach_hangInput[] | HoaDonBanUncheckedCreateWithoutKhach_hangInput[]
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutKhach_hangInput | HoaDonBanCreateOrConnectWithoutKhach_hangInput[]
    upsert?: HoaDonBanUpsertWithWhereUniqueWithoutKhach_hangInput | HoaDonBanUpsertWithWhereUniqueWithoutKhach_hangInput[]
    createMany?: HoaDonBanCreateManyKhach_hangInputEnvelope
    set?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    disconnect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    delete?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    connect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    update?: HoaDonBanUpdateWithWhereUniqueWithoutKhach_hangInput | HoaDonBanUpdateWithWhereUniqueWithoutKhach_hangInput[]
    updateMany?: HoaDonBanUpdateManyWithWhereWithoutKhach_hangInput | HoaDonBanUpdateManyWithWhereWithoutKhach_hangInput[]
    deleteMany?: HoaDonBanScalarWhereInput | HoaDonBanScalarWhereInput[]
  }

  export type HoaDonBanUncheckedUpdateManyWithoutKhach_hangNestedInput = {
    create?: XOR<HoaDonBanCreateWithoutKhach_hangInput, HoaDonBanUncheckedCreateWithoutKhach_hangInput> | HoaDonBanCreateWithoutKhach_hangInput[] | HoaDonBanUncheckedCreateWithoutKhach_hangInput[]
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutKhach_hangInput | HoaDonBanCreateOrConnectWithoutKhach_hangInput[]
    upsert?: HoaDonBanUpsertWithWhereUniqueWithoutKhach_hangInput | HoaDonBanUpsertWithWhereUniqueWithoutKhach_hangInput[]
    createMany?: HoaDonBanCreateManyKhach_hangInputEnvelope
    set?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    disconnect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    delete?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    connect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    update?: HoaDonBanUpdateWithWhereUniqueWithoutKhach_hangInput | HoaDonBanUpdateWithWhereUniqueWithoutKhach_hangInput[]
    updateMany?: HoaDonBanUpdateManyWithWhereWithoutKhach_hangInput | HoaDonBanUpdateManyWithWhereWithoutKhach_hangInput[]
    deleteMany?: HoaDonBanScalarWhereInput | HoaDonBanScalarWhereInput[]
  }

  export type PhieuNhapKhoCreateNestedManyWithoutNguoi_dungInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutNguoi_dungInput, PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput> | PhieuNhapKhoCreateWithoutNguoi_dungInput[] | PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput[]
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutNguoi_dungInput | PhieuNhapKhoCreateOrConnectWithoutNguoi_dungInput[]
    createMany?: PhieuNhapKhoCreateManyNguoi_dungInputEnvelope
    connect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
  }

  export type HoaDonBanCreateNestedManyWithoutNguoi_dungInput = {
    create?: XOR<HoaDonBanCreateWithoutNguoi_dungInput, HoaDonBanUncheckedCreateWithoutNguoi_dungInput> | HoaDonBanCreateWithoutNguoi_dungInput[] | HoaDonBanUncheckedCreateWithoutNguoi_dungInput[]
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutNguoi_dungInput | HoaDonBanCreateOrConnectWithoutNguoi_dungInput[]
    createMany?: HoaDonBanCreateManyNguoi_dungInputEnvelope
    connect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
  }

  export type PhieuNhapKhoUncheckedCreateNestedManyWithoutNguoi_dungInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutNguoi_dungInput, PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput> | PhieuNhapKhoCreateWithoutNguoi_dungInput[] | PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput[]
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutNguoi_dungInput | PhieuNhapKhoCreateOrConnectWithoutNguoi_dungInput[]
    createMany?: PhieuNhapKhoCreateManyNguoi_dungInputEnvelope
    connect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
  }

  export type HoaDonBanUncheckedCreateNestedManyWithoutNguoi_dungInput = {
    create?: XOR<HoaDonBanCreateWithoutNguoi_dungInput, HoaDonBanUncheckedCreateWithoutNguoi_dungInput> | HoaDonBanCreateWithoutNguoi_dungInput[] | HoaDonBanUncheckedCreateWithoutNguoi_dungInput[]
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutNguoi_dungInput | HoaDonBanCreateOrConnectWithoutNguoi_dungInput[]
    createMany?: HoaDonBanCreateManyNguoi_dungInputEnvelope
    connect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
  }

  export type EnumVaiTroFieldUpdateOperationsInput = {
    set?: $Enums.VaiTro
  }

  export type NullableEnumisGenderFieldUpdateOperationsInput = {
    set?: $Enums.isGender | null
    unset?: boolean
  }

  export type NullableEnumloaiXhFieldUpdateOperationsInput = {
    set?: $Enums.loaiXh | null
    unset?: boolean
  }

  export type PhieuNhapKhoUpdateManyWithoutNguoi_dungNestedInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutNguoi_dungInput, PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput> | PhieuNhapKhoCreateWithoutNguoi_dungInput[] | PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput[]
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutNguoi_dungInput | PhieuNhapKhoCreateOrConnectWithoutNguoi_dungInput[]
    upsert?: PhieuNhapKhoUpsertWithWhereUniqueWithoutNguoi_dungInput | PhieuNhapKhoUpsertWithWhereUniqueWithoutNguoi_dungInput[]
    createMany?: PhieuNhapKhoCreateManyNguoi_dungInputEnvelope
    set?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    disconnect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    delete?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    connect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    update?: PhieuNhapKhoUpdateWithWhereUniqueWithoutNguoi_dungInput | PhieuNhapKhoUpdateWithWhereUniqueWithoutNguoi_dungInput[]
    updateMany?: PhieuNhapKhoUpdateManyWithWhereWithoutNguoi_dungInput | PhieuNhapKhoUpdateManyWithWhereWithoutNguoi_dungInput[]
    deleteMany?: PhieuNhapKhoScalarWhereInput | PhieuNhapKhoScalarWhereInput[]
  }

  export type HoaDonBanUpdateManyWithoutNguoi_dungNestedInput = {
    create?: XOR<HoaDonBanCreateWithoutNguoi_dungInput, HoaDonBanUncheckedCreateWithoutNguoi_dungInput> | HoaDonBanCreateWithoutNguoi_dungInput[] | HoaDonBanUncheckedCreateWithoutNguoi_dungInput[]
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutNguoi_dungInput | HoaDonBanCreateOrConnectWithoutNguoi_dungInput[]
    upsert?: HoaDonBanUpsertWithWhereUniqueWithoutNguoi_dungInput | HoaDonBanUpsertWithWhereUniqueWithoutNguoi_dungInput[]
    createMany?: HoaDonBanCreateManyNguoi_dungInputEnvelope
    set?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    disconnect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    delete?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    connect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    update?: HoaDonBanUpdateWithWhereUniqueWithoutNguoi_dungInput | HoaDonBanUpdateWithWhereUniqueWithoutNguoi_dungInput[]
    updateMany?: HoaDonBanUpdateManyWithWhereWithoutNguoi_dungInput | HoaDonBanUpdateManyWithWhereWithoutNguoi_dungInput[]
    deleteMany?: HoaDonBanScalarWhereInput | HoaDonBanScalarWhereInput[]
  }

  export type PhieuNhapKhoUncheckedUpdateManyWithoutNguoi_dungNestedInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutNguoi_dungInput, PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput> | PhieuNhapKhoCreateWithoutNguoi_dungInput[] | PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput[]
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutNguoi_dungInput | PhieuNhapKhoCreateOrConnectWithoutNguoi_dungInput[]
    upsert?: PhieuNhapKhoUpsertWithWhereUniqueWithoutNguoi_dungInput | PhieuNhapKhoUpsertWithWhereUniqueWithoutNguoi_dungInput[]
    createMany?: PhieuNhapKhoCreateManyNguoi_dungInputEnvelope
    set?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    disconnect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    delete?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    connect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    update?: PhieuNhapKhoUpdateWithWhereUniqueWithoutNguoi_dungInput | PhieuNhapKhoUpdateWithWhereUniqueWithoutNguoi_dungInput[]
    updateMany?: PhieuNhapKhoUpdateManyWithWhereWithoutNguoi_dungInput | PhieuNhapKhoUpdateManyWithWhereWithoutNguoi_dungInput[]
    deleteMany?: PhieuNhapKhoScalarWhereInput | PhieuNhapKhoScalarWhereInput[]
  }

  export type HoaDonBanUncheckedUpdateManyWithoutNguoi_dungNestedInput = {
    create?: XOR<HoaDonBanCreateWithoutNguoi_dungInput, HoaDonBanUncheckedCreateWithoutNguoi_dungInput> | HoaDonBanCreateWithoutNguoi_dungInput[] | HoaDonBanUncheckedCreateWithoutNguoi_dungInput[]
    connectOrCreate?: HoaDonBanCreateOrConnectWithoutNguoi_dungInput | HoaDonBanCreateOrConnectWithoutNguoi_dungInput[]
    upsert?: HoaDonBanUpsertWithWhereUniqueWithoutNguoi_dungInput | HoaDonBanUpsertWithWhereUniqueWithoutNguoi_dungInput[]
    createMany?: HoaDonBanCreateManyNguoi_dungInputEnvelope
    set?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    disconnect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    delete?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    connect?: HoaDonBanWhereUniqueInput | HoaDonBanWhereUniqueInput[]
    update?: HoaDonBanUpdateWithWhereUniqueWithoutNguoi_dungInput | HoaDonBanUpdateWithWhereUniqueWithoutNguoi_dungInput[]
    updateMany?: HoaDonBanUpdateManyWithWhereWithoutNguoi_dungInput | HoaDonBanUpdateManyWithWhereWithoutNguoi_dungInput[]
    deleteMany?: HoaDonBanScalarWhereInput | HoaDonBanScalarWhereInput[]
  }

  export type SanPhamCreateNestedManyWithoutNha_cung_capInput = {
    create?: XOR<SanPhamCreateWithoutNha_cung_capInput, SanPhamUncheckedCreateWithoutNha_cung_capInput> | SanPhamCreateWithoutNha_cung_capInput[] | SanPhamUncheckedCreateWithoutNha_cung_capInput[]
    connectOrCreate?: SanPhamCreateOrConnectWithoutNha_cung_capInput | SanPhamCreateOrConnectWithoutNha_cung_capInput[]
    createMany?: SanPhamCreateManyNha_cung_capInputEnvelope
    connect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
  }

  export type PhieuNhapKhoCreateNestedManyWithoutNha_cung_capInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutNha_cung_capInput, PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput> | PhieuNhapKhoCreateWithoutNha_cung_capInput[] | PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput[]
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutNha_cung_capInput | PhieuNhapKhoCreateOrConnectWithoutNha_cung_capInput[]
    createMany?: PhieuNhapKhoCreateManyNha_cung_capInputEnvelope
    connect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
  }

  export type SanPhamUncheckedCreateNestedManyWithoutNha_cung_capInput = {
    create?: XOR<SanPhamCreateWithoutNha_cung_capInput, SanPhamUncheckedCreateWithoutNha_cung_capInput> | SanPhamCreateWithoutNha_cung_capInput[] | SanPhamUncheckedCreateWithoutNha_cung_capInput[]
    connectOrCreate?: SanPhamCreateOrConnectWithoutNha_cung_capInput | SanPhamCreateOrConnectWithoutNha_cung_capInput[]
    createMany?: SanPhamCreateManyNha_cung_capInputEnvelope
    connect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
  }

  export type PhieuNhapKhoUncheckedCreateNestedManyWithoutNha_cung_capInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutNha_cung_capInput, PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput> | PhieuNhapKhoCreateWithoutNha_cung_capInput[] | PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput[]
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutNha_cung_capInput | PhieuNhapKhoCreateOrConnectWithoutNha_cung_capInput[]
    createMany?: PhieuNhapKhoCreateManyNha_cung_capInputEnvelope
    connect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
  }

  export type SanPhamUpdateManyWithoutNha_cung_capNestedInput = {
    create?: XOR<SanPhamCreateWithoutNha_cung_capInput, SanPhamUncheckedCreateWithoutNha_cung_capInput> | SanPhamCreateWithoutNha_cung_capInput[] | SanPhamUncheckedCreateWithoutNha_cung_capInput[]
    connectOrCreate?: SanPhamCreateOrConnectWithoutNha_cung_capInput | SanPhamCreateOrConnectWithoutNha_cung_capInput[]
    upsert?: SanPhamUpsertWithWhereUniqueWithoutNha_cung_capInput | SanPhamUpsertWithWhereUniqueWithoutNha_cung_capInput[]
    createMany?: SanPhamCreateManyNha_cung_capInputEnvelope
    set?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    disconnect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    delete?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    connect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    update?: SanPhamUpdateWithWhereUniqueWithoutNha_cung_capInput | SanPhamUpdateWithWhereUniqueWithoutNha_cung_capInput[]
    updateMany?: SanPhamUpdateManyWithWhereWithoutNha_cung_capInput | SanPhamUpdateManyWithWhereWithoutNha_cung_capInput[]
    deleteMany?: SanPhamScalarWhereInput | SanPhamScalarWhereInput[]
  }

  export type PhieuNhapKhoUpdateManyWithoutNha_cung_capNestedInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutNha_cung_capInput, PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput> | PhieuNhapKhoCreateWithoutNha_cung_capInput[] | PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput[]
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutNha_cung_capInput | PhieuNhapKhoCreateOrConnectWithoutNha_cung_capInput[]
    upsert?: PhieuNhapKhoUpsertWithWhereUniqueWithoutNha_cung_capInput | PhieuNhapKhoUpsertWithWhereUniqueWithoutNha_cung_capInput[]
    createMany?: PhieuNhapKhoCreateManyNha_cung_capInputEnvelope
    set?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    disconnect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    delete?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    connect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    update?: PhieuNhapKhoUpdateWithWhereUniqueWithoutNha_cung_capInput | PhieuNhapKhoUpdateWithWhereUniqueWithoutNha_cung_capInput[]
    updateMany?: PhieuNhapKhoUpdateManyWithWhereWithoutNha_cung_capInput | PhieuNhapKhoUpdateManyWithWhereWithoutNha_cung_capInput[]
    deleteMany?: PhieuNhapKhoScalarWhereInput | PhieuNhapKhoScalarWhereInput[]
  }

  export type SanPhamUncheckedUpdateManyWithoutNha_cung_capNestedInput = {
    create?: XOR<SanPhamCreateWithoutNha_cung_capInput, SanPhamUncheckedCreateWithoutNha_cung_capInput> | SanPhamCreateWithoutNha_cung_capInput[] | SanPhamUncheckedCreateWithoutNha_cung_capInput[]
    connectOrCreate?: SanPhamCreateOrConnectWithoutNha_cung_capInput | SanPhamCreateOrConnectWithoutNha_cung_capInput[]
    upsert?: SanPhamUpsertWithWhereUniqueWithoutNha_cung_capInput | SanPhamUpsertWithWhereUniqueWithoutNha_cung_capInput[]
    createMany?: SanPhamCreateManyNha_cung_capInputEnvelope
    set?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    disconnect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    delete?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    connect?: SanPhamWhereUniqueInput | SanPhamWhereUniqueInput[]
    update?: SanPhamUpdateWithWhereUniqueWithoutNha_cung_capInput | SanPhamUpdateWithWhereUniqueWithoutNha_cung_capInput[]
    updateMany?: SanPhamUpdateManyWithWhereWithoutNha_cung_capInput | SanPhamUpdateManyWithWhereWithoutNha_cung_capInput[]
    deleteMany?: SanPhamScalarWhereInput | SanPhamScalarWhereInput[]
  }

  export type PhieuNhapKhoUncheckedUpdateManyWithoutNha_cung_capNestedInput = {
    create?: XOR<PhieuNhapKhoCreateWithoutNha_cung_capInput, PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput> | PhieuNhapKhoCreateWithoutNha_cung_capInput[] | PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput[]
    connectOrCreate?: PhieuNhapKhoCreateOrConnectWithoutNha_cung_capInput | PhieuNhapKhoCreateOrConnectWithoutNha_cung_capInput[]
    upsert?: PhieuNhapKhoUpsertWithWhereUniqueWithoutNha_cung_capInput | PhieuNhapKhoUpsertWithWhereUniqueWithoutNha_cung_capInput[]
    createMany?: PhieuNhapKhoCreateManyNha_cung_capInputEnvelope
    set?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    disconnect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    delete?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    connect?: PhieuNhapKhoWhereUniqueInput | PhieuNhapKhoWhereUniqueInput[]
    update?: PhieuNhapKhoUpdateWithWhereUniqueWithoutNha_cung_capInput | PhieuNhapKhoUpdateWithWhereUniqueWithoutNha_cung_capInput[]
    updateMany?: PhieuNhapKhoUpdateManyWithWhereWithoutNha_cung_capInput | PhieuNhapKhoUpdateManyWithWhereWithoutNha_cung_capInput[]
    deleteMany?: PhieuNhapKhoScalarWhereInput | PhieuNhapKhoScalarWhereInput[]
  }

  export type NhaCungCapCreateNestedOneWithoutPhieu_nhap_khosInput = {
    create?: XOR<NhaCungCapCreateWithoutPhieu_nhap_khosInput, NhaCungCapUncheckedCreateWithoutPhieu_nhap_khosInput>
    connectOrCreate?: NhaCungCapCreateOrConnectWithoutPhieu_nhap_khosInput
    connect?: NhaCungCapWhereUniqueInput
  }

  export type NguoiDungCreateNestedOneWithoutPhieu_nhap_khosInput = {
    create?: XOR<NguoiDungCreateWithoutPhieu_nhap_khosInput, NguoiDungUncheckedCreateWithoutPhieu_nhap_khosInput>
    connectOrCreate?: NguoiDungCreateOrConnectWithoutPhieu_nhap_khosInput
    connect?: NguoiDungWhereUniqueInput
  }

  export type ChiTietPhieuNhapCreateNestedManyWithoutPhieu_nhap_khoInput = {
    create?: XOR<ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput, ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput> | ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput[] | ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput[]
    connectOrCreate?: ChiTietPhieuNhapCreateOrConnectWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapCreateOrConnectWithoutPhieu_nhap_khoInput[]
    createMany?: ChiTietPhieuNhapCreateManyPhieu_nhap_khoInputEnvelope
    connect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
  }

  export type ChiTietPhieuNhapUncheckedCreateNestedManyWithoutPhieu_nhap_khoInput = {
    create?: XOR<ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput, ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput> | ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput[] | ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput[]
    connectOrCreate?: ChiTietPhieuNhapCreateOrConnectWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapCreateOrConnectWithoutPhieu_nhap_khoInput[]
    createMany?: ChiTietPhieuNhapCreateManyPhieu_nhap_khoInputEnvelope
    connect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
  }

  export type NhaCungCapUpdateOneRequiredWithoutPhieu_nhap_khosNestedInput = {
    create?: XOR<NhaCungCapCreateWithoutPhieu_nhap_khosInput, NhaCungCapUncheckedCreateWithoutPhieu_nhap_khosInput>
    connectOrCreate?: NhaCungCapCreateOrConnectWithoutPhieu_nhap_khosInput
    upsert?: NhaCungCapUpsertWithoutPhieu_nhap_khosInput
    connect?: NhaCungCapWhereUniqueInput
    update?: XOR<XOR<NhaCungCapUpdateToOneWithWhereWithoutPhieu_nhap_khosInput, NhaCungCapUpdateWithoutPhieu_nhap_khosInput>, NhaCungCapUncheckedUpdateWithoutPhieu_nhap_khosInput>
  }

  export type NguoiDungUpdateOneRequiredWithoutPhieu_nhap_khosNestedInput = {
    create?: XOR<NguoiDungCreateWithoutPhieu_nhap_khosInput, NguoiDungUncheckedCreateWithoutPhieu_nhap_khosInput>
    connectOrCreate?: NguoiDungCreateOrConnectWithoutPhieu_nhap_khosInput
    upsert?: NguoiDungUpsertWithoutPhieu_nhap_khosInput
    connect?: NguoiDungWhereUniqueInput
    update?: XOR<XOR<NguoiDungUpdateToOneWithWhereWithoutPhieu_nhap_khosInput, NguoiDungUpdateWithoutPhieu_nhap_khosInput>, NguoiDungUncheckedUpdateWithoutPhieu_nhap_khosInput>
  }

  export type ChiTietPhieuNhapUpdateManyWithoutPhieu_nhap_khoNestedInput = {
    create?: XOR<ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput, ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput> | ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput[] | ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput[]
    connectOrCreate?: ChiTietPhieuNhapCreateOrConnectWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapCreateOrConnectWithoutPhieu_nhap_khoInput[]
    upsert?: ChiTietPhieuNhapUpsertWithWhereUniqueWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapUpsertWithWhereUniqueWithoutPhieu_nhap_khoInput[]
    createMany?: ChiTietPhieuNhapCreateManyPhieu_nhap_khoInputEnvelope
    set?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    disconnect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    delete?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    connect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    update?: ChiTietPhieuNhapUpdateWithWhereUniqueWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapUpdateWithWhereUniqueWithoutPhieu_nhap_khoInput[]
    updateMany?: ChiTietPhieuNhapUpdateManyWithWhereWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapUpdateManyWithWhereWithoutPhieu_nhap_khoInput[]
    deleteMany?: ChiTietPhieuNhapScalarWhereInput | ChiTietPhieuNhapScalarWhereInput[]
  }

  export type ChiTietPhieuNhapUncheckedUpdateManyWithoutPhieu_nhap_khoNestedInput = {
    create?: XOR<ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput, ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput> | ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput[] | ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput[]
    connectOrCreate?: ChiTietPhieuNhapCreateOrConnectWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapCreateOrConnectWithoutPhieu_nhap_khoInput[]
    upsert?: ChiTietPhieuNhapUpsertWithWhereUniqueWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapUpsertWithWhereUniqueWithoutPhieu_nhap_khoInput[]
    createMany?: ChiTietPhieuNhapCreateManyPhieu_nhap_khoInputEnvelope
    set?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    disconnect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    delete?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    connect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    update?: ChiTietPhieuNhapUpdateWithWhereUniqueWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapUpdateWithWhereUniqueWithoutPhieu_nhap_khoInput[]
    updateMany?: ChiTietPhieuNhapUpdateManyWithWhereWithoutPhieu_nhap_khoInput | ChiTietPhieuNhapUpdateManyWithWhereWithoutPhieu_nhap_khoInput[]
    deleteMany?: ChiTietPhieuNhapScalarWhereInput | ChiTietPhieuNhapScalarWhereInput[]
  }

  export type DanhMucCreateNestedOneWithoutSan_phamsInput = {
    create?: XOR<DanhMucCreateWithoutSan_phamsInput, DanhMucUncheckedCreateWithoutSan_phamsInput>
    connectOrCreate?: DanhMucCreateOrConnectWithoutSan_phamsInput
    connect?: DanhMucWhereUniqueInput
  }

  export type NhaCungCapCreateNestedOneWithoutSan_phamsInput = {
    create?: XOR<NhaCungCapCreateWithoutSan_phamsInput, NhaCungCapUncheckedCreateWithoutSan_phamsInput>
    connectOrCreate?: NhaCungCapCreateOrConnectWithoutSan_phamsInput
    connect?: NhaCungCapWhereUniqueInput
  }

  export type ChiTietPhieuNhapCreateNestedManyWithoutSan_phamInput = {
    create?: XOR<ChiTietPhieuNhapCreateWithoutSan_phamInput, ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput> | ChiTietPhieuNhapCreateWithoutSan_phamInput[] | ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput[]
    connectOrCreate?: ChiTietPhieuNhapCreateOrConnectWithoutSan_phamInput | ChiTietPhieuNhapCreateOrConnectWithoutSan_phamInput[]
    createMany?: ChiTietPhieuNhapCreateManySan_phamInputEnvelope
    connect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
  }

  export type ChiTietHoaDonCreateNestedManyWithoutSan_phamInput = {
    create?: XOR<ChiTietHoaDonCreateWithoutSan_phamInput, ChiTietHoaDonUncheckedCreateWithoutSan_phamInput> | ChiTietHoaDonCreateWithoutSan_phamInput[] | ChiTietHoaDonUncheckedCreateWithoutSan_phamInput[]
    connectOrCreate?: ChiTietHoaDonCreateOrConnectWithoutSan_phamInput | ChiTietHoaDonCreateOrConnectWithoutSan_phamInput[]
    createMany?: ChiTietHoaDonCreateManySan_phamInputEnvelope
    connect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
  }

  export type ChiTietPhieuNhapUncheckedCreateNestedManyWithoutSan_phamInput = {
    create?: XOR<ChiTietPhieuNhapCreateWithoutSan_phamInput, ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput> | ChiTietPhieuNhapCreateWithoutSan_phamInput[] | ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput[]
    connectOrCreate?: ChiTietPhieuNhapCreateOrConnectWithoutSan_phamInput | ChiTietPhieuNhapCreateOrConnectWithoutSan_phamInput[]
    createMany?: ChiTietPhieuNhapCreateManySan_phamInputEnvelope
    connect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
  }

  export type ChiTietHoaDonUncheckedCreateNestedManyWithoutSan_phamInput = {
    create?: XOR<ChiTietHoaDonCreateWithoutSan_phamInput, ChiTietHoaDonUncheckedCreateWithoutSan_phamInput> | ChiTietHoaDonCreateWithoutSan_phamInput[] | ChiTietHoaDonUncheckedCreateWithoutSan_phamInput[]
    connectOrCreate?: ChiTietHoaDonCreateOrConnectWithoutSan_phamInput | ChiTietHoaDonCreateOrConnectWithoutSan_phamInput[]
    createMany?: ChiTietHoaDonCreateManySan_phamInputEnvelope
    connect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
    unset?: boolean
  }

  export type DanhMucUpdateOneRequiredWithoutSan_phamsNestedInput = {
    create?: XOR<DanhMucCreateWithoutSan_phamsInput, DanhMucUncheckedCreateWithoutSan_phamsInput>
    connectOrCreate?: DanhMucCreateOrConnectWithoutSan_phamsInput
    upsert?: DanhMucUpsertWithoutSan_phamsInput
    connect?: DanhMucWhereUniqueInput
    update?: XOR<XOR<DanhMucUpdateToOneWithWhereWithoutSan_phamsInput, DanhMucUpdateWithoutSan_phamsInput>, DanhMucUncheckedUpdateWithoutSan_phamsInput>
  }

  export type NhaCungCapUpdateOneWithoutSan_phamsNestedInput = {
    create?: XOR<NhaCungCapCreateWithoutSan_phamsInput, NhaCungCapUncheckedCreateWithoutSan_phamsInput>
    connectOrCreate?: NhaCungCapCreateOrConnectWithoutSan_phamsInput
    upsert?: NhaCungCapUpsertWithoutSan_phamsInput
    disconnect?: boolean
    delete?: NhaCungCapWhereInput | boolean
    connect?: NhaCungCapWhereUniqueInput
    update?: XOR<XOR<NhaCungCapUpdateToOneWithWhereWithoutSan_phamsInput, NhaCungCapUpdateWithoutSan_phamsInput>, NhaCungCapUncheckedUpdateWithoutSan_phamsInput>
  }

  export type ChiTietPhieuNhapUpdateManyWithoutSan_phamNestedInput = {
    create?: XOR<ChiTietPhieuNhapCreateWithoutSan_phamInput, ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput> | ChiTietPhieuNhapCreateWithoutSan_phamInput[] | ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput[]
    connectOrCreate?: ChiTietPhieuNhapCreateOrConnectWithoutSan_phamInput | ChiTietPhieuNhapCreateOrConnectWithoutSan_phamInput[]
    upsert?: ChiTietPhieuNhapUpsertWithWhereUniqueWithoutSan_phamInput | ChiTietPhieuNhapUpsertWithWhereUniqueWithoutSan_phamInput[]
    createMany?: ChiTietPhieuNhapCreateManySan_phamInputEnvelope
    set?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    disconnect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    delete?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    connect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    update?: ChiTietPhieuNhapUpdateWithWhereUniqueWithoutSan_phamInput | ChiTietPhieuNhapUpdateWithWhereUniqueWithoutSan_phamInput[]
    updateMany?: ChiTietPhieuNhapUpdateManyWithWhereWithoutSan_phamInput | ChiTietPhieuNhapUpdateManyWithWhereWithoutSan_phamInput[]
    deleteMany?: ChiTietPhieuNhapScalarWhereInput | ChiTietPhieuNhapScalarWhereInput[]
  }

  export type ChiTietHoaDonUpdateManyWithoutSan_phamNestedInput = {
    create?: XOR<ChiTietHoaDonCreateWithoutSan_phamInput, ChiTietHoaDonUncheckedCreateWithoutSan_phamInput> | ChiTietHoaDonCreateWithoutSan_phamInput[] | ChiTietHoaDonUncheckedCreateWithoutSan_phamInput[]
    connectOrCreate?: ChiTietHoaDonCreateOrConnectWithoutSan_phamInput | ChiTietHoaDonCreateOrConnectWithoutSan_phamInput[]
    upsert?: ChiTietHoaDonUpsertWithWhereUniqueWithoutSan_phamInput | ChiTietHoaDonUpsertWithWhereUniqueWithoutSan_phamInput[]
    createMany?: ChiTietHoaDonCreateManySan_phamInputEnvelope
    set?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    disconnect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    delete?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    connect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    update?: ChiTietHoaDonUpdateWithWhereUniqueWithoutSan_phamInput | ChiTietHoaDonUpdateWithWhereUniqueWithoutSan_phamInput[]
    updateMany?: ChiTietHoaDonUpdateManyWithWhereWithoutSan_phamInput | ChiTietHoaDonUpdateManyWithWhereWithoutSan_phamInput[]
    deleteMany?: ChiTietHoaDonScalarWhereInput | ChiTietHoaDonScalarWhereInput[]
  }

  export type ChiTietPhieuNhapUncheckedUpdateManyWithoutSan_phamNestedInput = {
    create?: XOR<ChiTietPhieuNhapCreateWithoutSan_phamInput, ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput> | ChiTietPhieuNhapCreateWithoutSan_phamInput[] | ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput[]
    connectOrCreate?: ChiTietPhieuNhapCreateOrConnectWithoutSan_phamInput | ChiTietPhieuNhapCreateOrConnectWithoutSan_phamInput[]
    upsert?: ChiTietPhieuNhapUpsertWithWhereUniqueWithoutSan_phamInput | ChiTietPhieuNhapUpsertWithWhereUniqueWithoutSan_phamInput[]
    createMany?: ChiTietPhieuNhapCreateManySan_phamInputEnvelope
    set?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    disconnect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    delete?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    connect?: ChiTietPhieuNhapWhereUniqueInput | ChiTietPhieuNhapWhereUniqueInput[]
    update?: ChiTietPhieuNhapUpdateWithWhereUniqueWithoutSan_phamInput | ChiTietPhieuNhapUpdateWithWhereUniqueWithoutSan_phamInput[]
    updateMany?: ChiTietPhieuNhapUpdateManyWithWhereWithoutSan_phamInput | ChiTietPhieuNhapUpdateManyWithWhereWithoutSan_phamInput[]
    deleteMany?: ChiTietPhieuNhapScalarWhereInput | ChiTietPhieuNhapScalarWhereInput[]
  }

  export type ChiTietHoaDonUncheckedUpdateManyWithoutSan_phamNestedInput = {
    create?: XOR<ChiTietHoaDonCreateWithoutSan_phamInput, ChiTietHoaDonUncheckedCreateWithoutSan_phamInput> | ChiTietHoaDonCreateWithoutSan_phamInput[] | ChiTietHoaDonUncheckedCreateWithoutSan_phamInput[]
    connectOrCreate?: ChiTietHoaDonCreateOrConnectWithoutSan_phamInput | ChiTietHoaDonCreateOrConnectWithoutSan_phamInput[]
    upsert?: ChiTietHoaDonUpsertWithWhereUniqueWithoutSan_phamInput | ChiTietHoaDonUpsertWithWhereUniqueWithoutSan_phamInput[]
    createMany?: ChiTietHoaDonCreateManySan_phamInputEnvelope
    set?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    disconnect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    delete?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    connect?: ChiTietHoaDonWhereUniqueInput | ChiTietHoaDonWhereUniqueInput[]
    update?: ChiTietHoaDonUpdateWithWhereUniqueWithoutSan_phamInput | ChiTietHoaDonUpdateWithWhereUniqueWithoutSan_phamInput[]
    updateMany?: ChiTietHoaDonUpdateManyWithWhereWithoutSan_phamInput | ChiTietHoaDonUpdateManyWithWhereWithoutSan_phamInput[]
    deleteMany?: ChiTietHoaDonScalarWhereInput | ChiTietHoaDonScalarWhereInput[]
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
    isSet?: boolean
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
    isSet?: boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumVaiTroFilter<$PrismaModel = never> = {
    equals?: $Enums.VaiTro | EnumVaiTroFieldRefInput<$PrismaModel>
    in?: $Enums.VaiTro[] | ListEnumVaiTroFieldRefInput<$PrismaModel>
    notIn?: $Enums.VaiTro[] | ListEnumVaiTroFieldRefInput<$PrismaModel>
    not?: NestedEnumVaiTroFilter<$PrismaModel> | $Enums.VaiTro
  }

  export type NestedEnumisGenderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.isGender | EnumisGenderFieldRefInput<$PrismaModel> | null
    in?: $Enums.isGender[] | ListEnumisGenderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.isGender[] | ListEnumisGenderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumisGenderNullableFilter<$PrismaModel> | $Enums.isGender | null
    isSet?: boolean
  }

  export type NestedEnumloaiXhNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.loaiXh | EnumloaiXhFieldRefInput<$PrismaModel> | null
    in?: $Enums.loaiXh[] | ListEnumloaiXhFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.loaiXh[] | ListEnumloaiXhFieldRefInput<$PrismaModel> | null
    not?: NestedEnumloaiXhNullableFilter<$PrismaModel> | $Enums.loaiXh | null
    isSet?: boolean
  }

  export type NestedEnumVaiTroWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VaiTro | EnumVaiTroFieldRefInput<$PrismaModel>
    in?: $Enums.VaiTro[] | ListEnumVaiTroFieldRefInput<$PrismaModel>
    notIn?: $Enums.VaiTro[] | ListEnumVaiTroFieldRefInput<$PrismaModel>
    not?: NestedEnumVaiTroWithAggregatesFilter<$PrismaModel> | $Enums.VaiTro
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVaiTroFilter<$PrismaModel>
    _max?: NestedEnumVaiTroFilter<$PrismaModel>
  }

  export type NestedEnumisGenderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.isGender | EnumisGenderFieldRefInput<$PrismaModel> | null
    in?: $Enums.isGender[] | ListEnumisGenderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.isGender[] | ListEnumisGenderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumisGenderNullableWithAggregatesFilter<$PrismaModel> | $Enums.isGender | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumisGenderNullableFilter<$PrismaModel>
    _max?: NestedEnumisGenderNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type NestedEnumloaiXhNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.loaiXh | EnumloaiXhFieldRefInput<$PrismaModel> | null
    in?: $Enums.loaiXh[] | ListEnumloaiXhFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.loaiXh[] | ListEnumloaiXhFieldRefInput<$PrismaModel> | null
    not?: NestedEnumloaiXhNullableWithAggregatesFilter<$PrismaModel> | $Enums.loaiXh | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumloaiXhNullableFilter<$PrismaModel>
    _max?: NestedEnumloaiXhNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
    isSet?: boolean
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type HoaDonBanCreateWithoutChi_tiet_hoa_donsInput = {
    id?: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
    nguoi_dung: NguoiDungCreateNestedOneWithoutHoa_don_bansInput
    khach_hang?: KhachHangCreateNestedOneWithoutHoa_don_bansInput
  }

  export type HoaDonBanUncheckedCreateWithoutChi_tiet_hoa_donsInput = {
    id?: string
    id_nguoi_dung: string
    id_khach_hang: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
  }

  export type HoaDonBanCreateOrConnectWithoutChi_tiet_hoa_donsInput = {
    where: HoaDonBanWhereUniqueInput
    create: XOR<HoaDonBanCreateWithoutChi_tiet_hoa_donsInput, HoaDonBanUncheckedCreateWithoutChi_tiet_hoa_donsInput>
  }

  export type SanPhamCreateWithoutChi_tiet_hoa_donsInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    danh_muc: DanhMucCreateNestedOneWithoutSan_phamsInput
    nha_cung_cap?: NhaCungCapCreateNestedOneWithoutSan_phamsInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamUncheckedCreateWithoutChi_tiet_hoa_donsInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    id_danh_muc: string
    id_nha_cung_cap: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamCreateOrConnectWithoutChi_tiet_hoa_donsInput = {
    where: SanPhamWhereUniqueInput
    create: XOR<SanPhamCreateWithoutChi_tiet_hoa_donsInput, SanPhamUncheckedCreateWithoutChi_tiet_hoa_donsInput>
  }

  export type HoaDonBanUpsertWithoutChi_tiet_hoa_donsInput = {
    update: XOR<HoaDonBanUpdateWithoutChi_tiet_hoa_donsInput, HoaDonBanUncheckedUpdateWithoutChi_tiet_hoa_donsInput>
    create: XOR<HoaDonBanCreateWithoutChi_tiet_hoa_donsInput, HoaDonBanUncheckedCreateWithoutChi_tiet_hoa_donsInput>
    where?: HoaDonBanWhereInput
  }

  export type HoaDonBanUpdateToOneWithWhereWithoutChi_tiet_hoa_donsInput = {
    where?: HoaDonBanWhereInput
    data: XOR<HoaDonBanUpdateWithoutChi_tiet_hoa_donsInput, HoaDonBanUncheckedUpdateWithoutChi_tiet_hoa_donsInput>
  }

  export type HoaDonBanUpdateWithoutChi_tiet_hoa_donsInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    nguoi_dung?: NguoiDungUpdateOneRequiredWithoutHoa_don_bansNestedInput
    khach_hang?: KhachHangUpdateOneWithoutHoa_don_bansNestedInput
  }

  export type HoaDonBanUncheckedUpdateWithoutChi_tiet_hoa_donsInput = {
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    id_khach_hang?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SanPhamUpsertWithoutChi_tiet_hoa_donsInput = {
    update: XOR<SanPhamUpdateWithoutChi_tiet_hoa_donsInput, SanPhamUncheckedUpdateWithoutChi_tiet_hoa_donsInput>
    create: XOR<SanPhamCreateWithoutChi_tiet_hoa_donsInput, SanPhamUncheckedCreateWithoutChi_tiet_hoa_donsInput>
    where?: SanPhamWhereInput
  }

  export type SanPhamUpdateToOneWithWhereWithoutChi_tiet_hoa_donsInput = {
    where?: SanPhamWhereInput
    data: XOR<SanPhamUpdateWithoutChi_tiet_hoa_donsInput, SanPhamUncheckedUpdateWithoutChi_tiet_hoa_donsInput>
  }

  export type SanPhamUpdateWithoutChi_tiet_hoa_donsInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    danh_muc?: DanhMucUpdateOneRequiredWithoutSan_phamsNestedInput
    nha_cung_cap?: NhaCungCapUpdateOneWithoutSan_phamsNestedInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUpdateManyWithoutSan_phamNestedInput
  }

  export type SanPhamUncheckedUpdateWithoutChi_tiet_hoa_donsInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    id_danh_muc?: StringFieldUpdateOperationsInput | string
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedUpdateManyWithoutSan_phamNestedInput
  }

  export type PhieuNhapKhoCreateWithoutChi_tiet_phieu_nhapsInput = {
    id?: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
    nha_cung_cap: NhaCungCapCreateNestedOneWithoutPhieu_nhap_khosInput
    nguoi_dung: NguoiDungCreateNestedOneWithoutPhieu_nhap_khosInput
  }

  export type PhieuNhapKhoUncheckedCreateWithoutChi_tiet_phieu_nhapsInput = {
    id?: string
    id_nha_cung_cap: string
    id_nguoi_dung: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
  }

  export type PhieuNhapKhoCreateOrConnectWithoutChi_tiet_phieu_nhapsInput = {
    where: PhieuNhapKhoWhereUniqueInput
    create: XOR<PhieuNhapKhoCreateWithoutChi_tiet_phieu_nhapsInput, PhieuNhapKhoUncheckedCreateWithoutChi_tiet_phieu_nhapsInput>
  }

  export type SanPhamCreateWithoutChi_tiet_phieu_nhapsInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    danh_muc: DanhMucCreateNestedOneWithoutSan_phamsInput
    nha_cung_cap?: NhaCungCapCreateNestedOneWithoutSan_phamsInput
    chi_tiet_hoa_dons?: ChiTietHoaDonCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamUncheckedCreateWithoutChi_tiet_phieu_nhapsInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    id_danh_muc: string
    id_nha_cung_cap: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamCreateOrConnectWithoutChi_tiet_phieu_nhapsInput = {
    where: SanPhamWhereUniqueInput
    create: XOR<SanPhamCreateWithoutChi_tiet_phieu_nhapsInput, SanPhamUncheckedCreateWithoutChi_tiet_phieu_nhapsInput>
  }

  export type PhieuNhapKhoUpsertWithoutChi_tiet_phieu_nhapsInput = {
    update: XOR<PhieuNhapKhoUpdateWithoutChi_tiet_phieu_nhapsInput, PhieuNhapKhoUncheckedUpdateWithoutChi_tiet_phieu_nhapsInput>
    create: XOR<PhieuNhapKhoCreateWithoutChi_tiet_phieu_nhapsInput, PhieuNhapKhoUncheckedCreateWithoutChi_tiet_phieu_nhapsInput>
    where?: PhieuNhapKhoWhereInput
  }

  export type PhieuNhapKhoUpdateToOneWithWhereWithoutChi_tiet_phieu_nhapsInput = {
    where?: PhieuNhapKhoWhereInput
    data: XOR<PhieuNhapKhoUpdateWithoutChi_tiet_phieu_nhapsInput, PhieuNhapKhoUncheckedUpdateWithoutChi_tiet_phieu_nhapsInput>
  }

  export type PhieuNhapKhoUpdateWithoutChi_tiet_phieu_nhapsInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    nha_cung_cap?: NhaCungCapUpdateOneRequiredWithoutPhieu_nhap_khosNestedInput
    nguoi_dung?: NguoiDungUpdateOneRequiredWithoutPhieu_nhap_khosNestedInput
  }

  export type PhieuNhapKhoUncheckedUpdateWithoutChi_tiet_phieu_nhapsInput = {
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SanPhamUpsertWithoutChi_tiet_phieu_nhapsInput = {
    update: XOR<SanPhamUpdateWithoutChi_tiet_phieu_nhapsInput, SanPhamUncheckedUpdateWithoutChi_tiet_phieu_nhapsInput>
    create: XOR<SanPhamCreateWithoutChi_tiet_phieu_nhapsInput, SanPhamUncheckedCreateWithoutChi_tiet_phieu_nhapsInput>
    where?: SanPhamWhereInput
  }

  export type SanPhamUpdateToOneWithWhereWithoutChi_tiet_phieu_nhapsInput = {
    where?: SanPhamWhereInput
    data: XOR<SanPhamUpdateWithoutChi_tiet_phieu_nhapsInput, SanPhamUncheckedUpdateWithoutChi_tiet_phieu_nhapsInput>
  }

  export type SanPhamUpdateWithoutChi_tiet_phieu_nhapsInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    danh_muc?: DanhMucUpdateOneRequiredWithoutSan_phamsNestedInput
    nha_cung_cap?: NhaCungCapUpdateOneWithoutSan_phamsNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUpdateManyWithoutSan_phamNestedInput
  }

  export type SanPhamUncheckedUpdateWithoutChi_tiet_phieu_nhapsInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    id_danh_muc?: StringFieldUpdateOperationsInput | string
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedUpdateManyWithoutSan_phamNestedInput
  }

  export type SanPhamCreateWithoutDanh_mucInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    nha_cung_cap?: NhaCungCapCreateNestedOneWithoutSan_phamsInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapCreateNestedManyWithoutSan_phamInput
    chi_tiet_hoa_dons?: ChiTietHoaDonCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamUncheckedCreateWithoutDanh_mucInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    id_nha_cung_cap: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedCreateNestedManyWithoutSan_phamInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamCreateOrConnectWithoutDanh_mucInput = {
    where: SanPhamWhereUniqueInput
    create: XOR<SanPhamCreateWithoutDanh_mucInput, SanPhamUncheckedCreateWithoutDanh_mucInput>
  }

  export type SanPhamCreateManyDanh_mucInputEnvelope = {
    data: SanPhamCreateManyDanh_mucInput | SanPhamCreateManyDanh_mucInput[]
  }

  export type SanPhamUpsertWithWhereUniqueWithoutDanh_mucInput = {
    where: SanPhamWhereUniqueInput
    update: XOR<SanPhamUpdateWithoutDanh_mucInput, SanPhamUncheckedUpdateWithoutDanh_mucInput>
    create: XOR<SanPhamCreateWithoutDanh_mucInput, SanPhamUncheckedCreateWithoutDanh_mucInput>
  }

  export type SanPhamUpdateWithWhereUniqueWithoutDanh_mucInput = {
    where: SanPhamWhereUniqueInput
    data: XOR<SanPhamUpdateWithoutDanh_mucInput, SanPhamUncheckedUpdateWithoutDanh_mucInput>
  }

  export type SanPhamUpdateManyWithWhereWithoutDanh_mucInput = {
    where: SanPhamScalarWhereInput
    data: XOR<SanPhamUpdateManyMutationInput, SanPhamUncheckedUpdateManyWithoutDanh_mucInput>
  }

  export type SanPhamScalarWhereInput = {
    AND?: SanPhamScalarWhereInput | SanPhamScalarWhereInput[]
    OR?: SanPhamScalarWhereInput[]
    NOT?: SanPhamScalarWhereInput | SanPhamScalarWhereInput[]
    id?: StringFilter<"SanPham"> | string
    ma_vach?: StringNullableFilter<"SanPham"> | string | null
    ten_san_pham?: StringFilter<"SanPham"> | string
    id_danh_muc?: StringFilter<"SanPham"> | string
    id_nha_cung_cap?: StringFilter<"SanPham"> | string
    don_vi_tinh?: StringFilter<"SanPham"> | string
    gia_nhap?: FloatFilter<"SanPham"> | number
    gia_ban?: FloatFilter<"SanPham"> | number
    so_luong_ton?: IntFilter<"SanPham"> | number
    ngay_tao?: DateTimeFilter<"SanPham"> | Date | string
    ngay_cap_nhat?: DateTimeNullableFilter<"SanPham"> | Date | string | null
  }

  export type NguoiDungCreateWithoutHoa_don_bansInput = {
    id?: string
    ten_dang_nhap: string
    mat_khau?: string | null
    ho_ten?: string | null
    vai_tro?: $Enums.VaiTro
    ngay_tao?: Date | string
    gioi_tinh?: $Enums.isGender | null
    email?: string | null
    so_dien_thoai?: string | null
    ngay_cap_nhat?: Date | string
    id_mxh?: string | null
    loai_mxh?: $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoCreateNestedManyWithoutNguoi_dungInput
  }

  export type NguoiDungUncheckedCreateWithoutHoa_don_bansInput = {
    id?: string
    ten_dang_nhap: string
    mat_khau?: string | null
    ho_ten?: string | null
    vai_tro?: $Enums.VaiTro
    ngay_tao?: Date | string
    gioi_tinh?: $Enums.isGender | null
    email?: string | null
    so_dien_thoai?: string | null
    ngay_cap_nhat?: Date | string
    id_mxh?: string | null
    loai_mxh?: $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoUncheckedCreateNestedManyWithoutNguoi_dungInput
  }

  export type NguoiDungCreateOrConnectWithoutHoa_don_bansInput = {
    where: NguoiDungWhereUniqueInput
    create: XOR<NguoiDungCreateWithoutHoa_don_bansInput, NguoiDungUncheckedCreateWithoutHoa_don_bansInput>
  }

  export type KhachHangCreateWithoutHoa_don_bansInput = {
    id?: string
    ten_khach_hang: string
    so_dien_thoai: string
    tien_no?: number
    diem_tich_luy?: number
    ngay_tao?: Date | string
  }

  export type KhachHangUncheckedCreateWithoutHoa_don_bansInput = {
    id?: string
    ten_khach_hang: string
    so_dien_thoai: string
    tien_no?: number
    diem_tich_luy?: number
    ngay_tao?: Date | string
  }

  export type KhachHangCreateOrConnectWithoutHoa_don_bansInput = {
    where: KhachHangWhereUniqueInput
    create: XOR<KhachHangCreateWithoutHoa_don_bansInput, KhachHangUncheckedCreateWithoutHoa_don_bansInput>
  }

  export type ChiTietHoaDonCreateWithoutHoa_don_banInput = {
    id?: string
    so_luong: number
    gia_ban_thuc_te: number
    san_pham: SanPhamCreateNestedOneWithoutChi_tiet_hoa_donsInput
  }

  export type ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput = {
    id?: string
    id_san_pham: string
    so_luong: number
    gia_ban_thuc_te: number
  }

  export type ChiTietHoaDonCreateOrConnectWithoutHoa_don_banInput = {
    where: ChiTietHoaDonWhereUniqueInput
    create: XOR<ChiTietHoaDonCreateWithoutHoa_don_banInput, ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput>
  }

  export type ChiTietHoaDonCreateManyHoa_don_banInputEnvelope = {
    data: ChiTietHoaDonCreateManyHoa_don_banInput | ChiTietHoaDonCreateManyHoa_don_banInput[]
  }

  export type NguoiDungUpsertWithoutHoa_don_bansInput = {
    update: XOR<NguoiDungUpdateWithoutHoa_don_bansInput, NguoiDungUncheckedUpdateWithoutHoa_don_bansInput>
    create: XOR<NguoiDungCreateWithoutHoa_don_bansInput, NguoiDungUncheckedCreateWithoutHoa_don_bansInput>
    where?: NguoiDungWhereInput
  }

  export type NguoiDungUpdateToOneWithWhereWithoutHoa_don_bansInput = {
    where?: NguoiDungWhereInput
    data: XOR<NguoiDungUpdateWithoutHoa_don_bansInput, NguoiDungUncheckedUpdateWithoutHoa_don_bansInput>
  }

  export type NguoiDungUpdateWithoutHoa_don_bansInput = {
    ten_dang_nhap?: StringFieldUpdateOperationsInput | string
    mat_khau?: NullableStringFieldUpdateOperationsInput | string | null
    ho_ten?: NullableStringFieldUpdateOperationsInput | string | null
    vai_tro?: EnumVaiTroFieldUpdateOperationsInput | $Enums.VaiTro
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    gioi_tinh?: NullableEnumisGenderFieldUpdateOperationsInput | $Enums.isGender | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    so_dien_thoai?: NullableStringFieldUpdateOperationsInput | string | null
    ngay_cap_nhat?: DateTimeFieldUpdateOperationsInput | Date | string
    id_mxh?: NullableStringFieldUpdateOperationsInput | string | null
    loai_mxh?: NullableEnumloaiXhFieldUpdateOperationsInput | $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoUpdateManyWithoutNguoi_dungNestedInput
  }

  export type NguoiDungUncheckedUpdateWithoutHoa_don_bansInput = {
    ten_dang_nhap?: StringFieldUpdateOperationsInput | string
    mat_khau?: NullableStringFieldUpdateOperationsInput | string | null
    ho_ten?: NullableStringFieldUpdateOperationsInput | string | null
    vai_tro?: EnumVaiTroFieldUpdateOperationsInput | $Enums.VaiTro
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    gioi_tinh?: NullableEnumisGenderFieldUpdateOperationsInput | $Enums.isGender | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    so_dien_thoai?: NullableStringFieldUpdateOperationsInput | string | null
    ngay_cap_nhat?: DateTimeFieldUpdateOperationsInput | Date | string
    id_mxh?: NullableStringFieldUpdateOperationsInput | string | null
    loai_mxh?: NullableEnumloaiXhFieldUpdateOperationsInput | $Enums.loaiXh | null
    phieu_nhap_khos?: PhieuNhapKhoUncheckedUpdateManyWithoutNguoi_dungNestedInput
  }

  export type KhachHangUpsertWithoutHoa_don_bansInput = {
    update: XOR<KhachHangUpdateWithoutHoa_don_bansInput, KhachHangUncheckedUpdateWithoutHoa_don_bansInput>
    create: XOR<KhachHangCreateWithoutHoa_don_bansInput, KhachHangUncheckedCreateWithoutHoa_don_bansInput>
    where?: KhachHangWhereInput
  }

  export type KhachHangUpdateToOneWithWhereWithoutHoa_don_bansInput = {
    where?: KhachHangWhereInput
    data: XOR<KhachHangUpdateWithoutHoa_don_bansInput, KhachHangUncheckedUpdateWithoutHoa_don_bansInput>
  }

  export type KhachHangUpdateWithoutHoa_don_bansInput = {
    ten_khach_hang?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    diem_tich_luy?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KhachHangUncheckedUpdateWithoutHoa_don_bansInput = {
    ten_khach_hang?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    diem_tich_luy?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChiTietHoaDonUpsertWithWhereUniqueWithoutHoa_don_banInput = {
    where: ChiTietHoaDonWhereUniqueInput
    update: XOR<ChiTietHoaDonUpdateWithoutHoa_don_banInput, ChiTietHoaDonUncheckedUpdateWithoutHoa_don_banInput>
    create: XOR<ChiTietHoaDonCreateWithoutHoa_don_banInput, ChiTietHoaDonUncheckedCreateWithoutHoa_don_banInput>
  }

  export type ChiTietHoaDonUpdateWithWhereUniqueWithoutHoa_don_banInput = {
    where: ChiTietHoaDonWhereUniqueInput
    data: XOR<ChiTietHoaDonUpdateWithoutHoa_don_banInput, ChiTietHoaDonUncheckedUpdateWithoutHoa_don_banInput>
  }

  export type ChiTietHoaDonUpdateManyWithWhereWithoutHoa_don_banInput = {
    where: ChiTietHoaDonScalarWhereInput
    data: XOR<ChiTietHoaDonUpdateManyMutationInput, ChiTietHoaDonUncheckedUpdateManyWithoutHoa_don_banInput>
  }

  export type ChiTietHoaDonScalarWhereInput = {
    AND?: ChiTietHoaDonScalarWhereInput | ChiTietHoaDonScalarWhereInput[]
    OR?: ChiTietHoaDonScalarWhereInput[]
    NOT?: ChiTietHoaDonScalarWhereInput | ChiTietHoaDonScalarWhereInput[]
    id?: StringFilter<"ChiTietHoaDon"> | string
    id_hoa_don?: StringFilter<"ChiTietHoaDon"> | string
    id_san_pham?: StringFilter<"ChiTietHoaDon"> | string
    so_luong?: IntFilter<"ChiTietHoaDon"> | number
    gia_ban_thuc_te?: FloatFilter<"ChiTietHoaDon"> | number
  }

  export type HoaDonBanCreateWithoutKhach_hangInput = {
    id?: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
    nguoi_dung: NguoiDungCreateNestedOneWithoutHoa_don_bansInput
    chi_tiet_hoa_dons?: ChiTietHoaDonCreateNestedManyWithoutHoa_don_banInput
  }

  export type HoaDonBanUncheckedCreateWithoutKhach_hangInput = {
    id?: string
    id_nguoi_dung: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedCreateNestedManyWithoutHoa_don_banInput
  }

  export type HoaDonBanCreateOrConnectWithoutKhach_hangInput = {
    where: HoaDonBanWhereUniqueInput
    create: XOR<HoaDonBanCreateWithoutKhach_hangInput, HoaDonBanUncheckedCreateWithoutKhach_hangInput>
  }

  export type HoaDonBanCreateManyKhach_hangInputEnvelope = {
    data: HoaDonBanCreateManyKhach_hangInput | HoaDonBanCreateManyKhach_hangInput[]
  }

  export type HoaDonBanUpsertWithWhereUniqueWithoutKhach_hangInput = {
    where: HoaDonBanWhereUniqueInput
    update: XOR<HoaDonBanUpdateWithoutKhach_hangInput, HoaDonBanUncheckedUpdateWithoutKhach_hangInput>
    create: XOR<HoaDonBanCreateWithoutKhach_hangInput, HoaDonBanUncheckedCreateWithoutKhach_hangInput>
  }

  export type HoaDonBanUpdateWithWhereUniqueWithoutKhach_hangInput = {
    where: HoaDonBanWhereUniqueInput
    data: XOR<HoaDonBanUpdateWithoutKhach_hangInput, HoaDonBanUncheckedUpdateWithoutKhach_hangInput>
  }

  export type HoaDonBanUpdateManyWithWhereWithoutKhach_hangInput = {
    where: HoaDonBanScalarWhereInput
    data: XOR<HoaDonBanUpdateManyMutationInput, HoaDonBanUncheckedUpdateManyWithoutKhach_hangInput>
  }

  export type HoaDonBanScalarWhereInput = {
    AND?: HoaDonBanScalarWhereInput | HoaDonBanScalarWhereInput[]
    OR?: HoaDonBanScalarWhereInput[]
    NOT?: HoaDonBanScalarWhereInput | HoaDonBanScalarWhereInput[]
    id?: StringFilter<"HoaDonBan"> | string
    id_nguoi_dung?: StringFilter<"HoaDonBan"> | string
    id_khach_hang?: StringFilter<"HoaDonBan"> | string
    tong_tien?: FloatFilter<"HoaDonBan"> | number
    tien_khach_dua?: FloatFilter<"HoaDonBan"> | number
    phuong_thuc_thanh_toan?: StringFilter<"HoaDonBan"> | string
    trang_thai?: StringFilter<"HoaDonBan"> | string
    ngay_tao?: DateTimeFilter<"HoaDonBan"> | Date | string
  }

  export type PhieuNhapKhoCreateWithoutNguoi_dungInput = {
    id?: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
    nha_cung_cap: NhaCungCapCreateNestedOneWithoutPhieu_nhap_khosInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapCreateNestedManyWithoutPhieu_nhap_khoInput
  }

  export type PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput = {
    id?: string
    id_nha_cung_cap: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedCreateNestedManyWithoutPhieu_nhap_khoInput
  }

  export type PhieuNhapKhoCreateOrConnectWithoutNguoi_dungInput = {
    where: PhieuNhapKhoWhereUniqueInput
    create: XOR<PhieuNhapKhoCreateWithoutNguoi_dungInput, PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput>
  }

  export type PhieuNhapKhoCreateManyNguoi_dungInputEnvelope = {
    data: PhieuNhapKhoCreateManyNguoi_dungInput | PhieuNhapKhoCreateManyNguoi_dungInput[]
  }

  export type HoaDonBanCreateWithoutNguoi_dungInput = {
    id?: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
    khach_hang?: KhachHangCreateNestedOneWithoutHoa_don_bansInput
    chi_tiet_hoa_dons?: ChiTietHoaDonCreateNestedManyWithoutHoa_don_banInput
  }

  export type HoaDonBanUncheckedCreateWithoutNguoi_dungInput = {
    id?: string
    id_khach_hang: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedCreateNestedManyWithoutHoa_don_banInput
  }

  export type HoaDonBanCreateOrConnectWithoutNguoi_dungInput = {
    where: HoaDonBanWhereUniqueInput
    create: XOR<HoaDonBanCreateWithoutNguoi_dungInput, HoaDonBanUncheckedCreateWithoutNguoi_dungInput>
  }

  export type HoaDonBanCreateManyNguoi_dungInputEnvelope = {
    data: HoaDonBanCreateManyNguoi_dungInput | HoaDonBanCreateManyNguoi_dungInput[]
  }

  export type PhieuNhapKhoUpsertWithWhereUniqueWithoutNguoi_dungInput = {
    where: PhieuNhapKhoWhereUniqueInput
    update: XOR<PhieuNhapKhoUpdateWithoutNguoi_dungInput, PhieuNhapKhoUncheckedUpdateWithoutNguoi_dungInput>
    create: XOR<PhieuNhapKhoCreateWithoutNguoi_dungInput, PhieuNhapKhoUncheckedCreateWithoutNguoi_dungInput>
  }

  export type PhieuNhapKhoUpdateWithWhereUniqueWithoutNguoi_dungInput = {
    where: PhieuNhapKhoWhereUniqueInput
    data: XOR<PhieuNhapKhoUpdateWithoutNguoi_dungInput, PhieuNhapKhoUncheckedUpdateWithoutNguoi_dungInput>
  }

  export type PhieuNhapKhoUpdateManyWithWhereWithoutNguoi_dungInput = {
    where: PhieuNhapKhoScalarWhereInput
    data: XOR<PhieuNhapKhoUpdateManyMutationInput, PhieuNhapKhoUncheckedUpdateManyWithoutNguoi_dungInput>
  }

  export type PhieuNhapKhoScalarWhereInput = {
    AND?: PhieuNhapKhoScalarWhereInput | PhieuNhapKhoScalarWhereInput[]
    OR?: PhieuNhapKhoScalarWhereInput[]
    NOT?: PhieuNhapKhoScalarWhereInput | PhieuNhapKhoScalarWhereInput[]
    id?: StringFilter<"PhieuNhapKho"> | string
    id_nha_cung_cap?: StringFilter<"PhieuNhapKho"> | string
    id_nguoi_dung?: StringFilter<"PhieuNhapKho"> | string
    tong_tien?: FloatFilter<"PhieuNhapKho"> | number
    tien_da_tra?: FloatFilter<"PhieuNhapKho"> | number
    trang_thai?: StringFilter<"PhieuNhapKho"> | string
    ngay_tao?: DateTimeFilter<"PhieuNhapKho"> | Date | string
  }

  export type HoaDonBanUpsertWithWhereUniqueWithoutNguoi_dungInput = {
    where: HoaDonBanWhereUniqueInput
    update: XOR<HoaDonBanUpdateWithoutNguoi_dungInput, HoaDonBanUncheckedUpdateWithoutNguoi_dungInput>
    create: XOR<HoaDonBanCreateWithoutNguoi_dungInput, HoaDonBanUncheckedCreateWithoutNguoi_dungInput>
  }

  export type HoaDonBanUpdateWithWhereUniqueWithoutNguoi_dungInput = {
    where: HoaDonBanWhereUniqueInput
    data: XOR<HoaDonBanUpdateWithoutNguoi_dungInput, HoaDonBanUncheckedUpdateWithoutNguoi_dungInput>
  }

  export type HoaDonBanUpdateManyWithWhereWithoutNguoi_dungInput = {
    where: HoaDonBanScalarWhereInput
    data: XOR<HoaDonBanUpdateManyMutationInput, HoaDonBanUncheckedUpdateManyWithoutNguoi_dungInput>
  }

  export type SanPhamCreateWithoutNha_cung_capInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    danh_muc: DanhMucCreateNestedOneWithoutSan_phamsInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapCreateNestedManyWithoutSan_phamInput
    chi_tiet_hoa_dons?: ChiTietHoaDonCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamUncheckedCreateWithoutNha_cung_capInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    id_danh_muc: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedCreateNestedManyWithoutSan_phamInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedCreateNestedManyWithoutSan_phamInput
  }

  export type SanPhamCreateOrConnectWithoutNha_cung_capInput = {
    where: SanPhamWhereUniqueInput
    create: XOR<SanPhamCreateWithoutNha_cung_capInput, SanPhamUncheckedCreateWithoutNha_cung_capInput>
  }

  export type SanPhamCreateManyNha_cung_capInputEnvelope = {
    data: SanPhamCreateManyNha_cung_capInput | SanPhamCreateManyNha_cung_capInput[]
  }

  export type PhieuNhapKhoCreateWithoutNha_cung_capInput = {
    id?: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
    nguoi_dung: NguoiDungCreateNestedOneWithoutPhieu_nhap_khosInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapCreateNestedManyWithoutPhieu_nhap_khoInput
  }

  export type PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput = {
    id?: string
    id_nguoi_dung: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedCreateNestedManyWithoutPhieu_nhap_khoInput
  }

  export type PhieuNhapKhoCreateOrConnectWithoutNha_cung_capInput = {
    where: PhieuNhapKhoWhereUniqueInput
    create: XOR<PhieuNhapKhoCreateWithoutNha_cung_capInput, PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput>
  }

  export type PhieuNhapKhoCreateManyNha_cung_capInputEnvelope = {
    data: PhieuNhapKhoCreateManyNha_cung_capInput | PhieuNhapKhoCreateManyNha_cung_capInput[]
  }

  export type SanPhamUpsertWithWhereUniqueWithoutNha_cung_capInput = {
    where: SanPhamWhereUniqueInput
    update: XOR<SanPhamUpdateWithoutNha_cung_capInput, SanPhamUncheckedUpdateWithoutNha_cung_capInput>
    create: XOR<SanPhamCreateWithoutNha_cung_capInput, SanPhamUncheckedCreateWithoutNha_cung_capInput>
  }

  export type SanPhamUpdateWithWhereUniqueWithoutNha_cung_capInput = {
    where: SanPhamWhereUniqueInput
    data: XOR<SanPhamUpdateWithoutNha_cung_capInput, SanPhamUncheckedUpdateWithoutNha_cung_capInput>
  }

  export type SanPhamUpdateManyWithWhereWithoutNha_cung_capInput = {
    where: SanPhamScalarWhereInput
    data: XOR<SanPhamUpdateManyMutationInput, SanPhamUncheckedUpdateManyWithoutNha_cung_capInput>
  }

  export type PhieuNhapKhoUpsertWithWhereUniqueWithoutNha_cung_capInput = {
    where: PhieuNhapKhoWhereUniqueInput
    update: XOR<PhieuNhapKhoUpdateWithoutNha_cung_capInput, PhieuNhapKhoUncheckedUpdateWithoutNha_cung_capInput>
    create: XOR<PhieuNhapKhoCreateWithoutNha_cung_capInput, PhieuNhapKhoUncheckedCreateWithoutNha_cung_capInput>
  }

  export type PhieuNhapKhoUpdateWithWhereUniqueWithoutNha_cung_capInput = {
    where: PhieuNhapKhoWhereUniqueInput
    data: XOR<PhieuNhapKhoUpdateWithoutNha_cung_capInput, PhieuNhapKhoUncheckedUpdateWithoutNha_cung_capInput>
  }

  export type PhieuNhapKhoUpdateManyWithWhereWithoutNha_cung_capInput = {
    where: PhieuNhapKhoScalarWhereInput
    data: XOR<PhieuNhapKhoUpdateManyMutationInput, PhieuNhapKhoUncheckedUpdateManyWithoutNha_cung_capInput>
  }

  export type NhaCungCapCreateWithoutPhieu_nhap_khosInput = {
    id?: string
    ten_nha_cung_cap: string
    so_dien_thoai: string
    dia_chi: string
    tien_no?: number
    san_phams?: SanPhamCreateNestedManyWithoutNha_cung_capInput
  }

  export type NhaCungCapUncheckedCreateWithoutPhieu_nhap_khosInput = {
    id?: string
    ten_nha_cung_cap: string
    so_dien_thoai: string
    dia_chi: string
    tien_no?: number
    san_phams?: SanPhamUncheckedCreateNestedManyWithoutNha_cung_capInput
  }

  export type NhaCungCapCreateOrConnectWithoutPhieu_nhap_khosInput = {
    where: NhaCungCapWhereUniqueInput
    create: XOR<NhaCungCapCreateWithoutPhieu_nhap_khosInput, NhaCungCapUncheckedCreateWithoutPhieu_nhap_khosInput>
  }

  export type NguoiDungCreateWithoutPhieu_nhap_khosInput = {
    id?: string
    ten_dang_nhap: string
    mat_khau?: string | null
    ho_ten?: string | null
    vai_tro?: $Enums.VaiTro
    ngay_tao?: Date | string
    gioi_tinh?: $Enums.isGender | null
    email?: string | null
    so_dien_thoai?: string | null
    ngay_cap_nhat?: Date | string
    id_mxh?: string | null
    loai_mxh?: $Enums.loaiXh | null
    hoa_don_bans?: HoaDonBanCreateNestedManyWithoutNguoi_dungInput
  }

  export type NguoiDungUncheckedCreateWithoutPhieu_nhap_khosInput = {
    id?: string
    ten_dang_nhap: string
    mat_khau?: string | null
    ho_ten?: string | null
    vai_tro?: $Enums.VaiTro
    ngay_tao?: Date | string
    gioi_tinh?: $Enums.isGender | null
    email?: string | null
    so_dien_thoai?: string | null
    ngay_cap_nhat?: Date | string
    id_mxh?: string | null
    loai_mxh?: $Enums.loaiXh | null
    hoa_don_bans?: HoaDonBanUncheckedCreateNestedManyWithoutNguoi_dungInput
  }

  export type NguoiDungCreateOrConnectWithoutPhieu_nhap_khosInput = {
    where: NguoiDungWhereUniqueInput
    create: XOR<NguoiDungCreateWithoutPhieu_nhap_khosInput, NguoiDungUncheckedCreateWithoutPhieu_nhap_khosInput>
  }

  export type ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput = {
    id?: string
    so_luong: number
    gia_nhap_thuc_te: number
    san_pham: SanPhamCreateNestedOneWithoutChi_tiet_phieu_nhapsInput
  }

  export type ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput = {
    id?: string
    id_san_pham: string
    so_luong: number
    gia_nhap_thuc_te: number
  }

  export type ChiTietPhieuNhapCreateOrConnectWithoutPhieu_nhap_khoInput = {
    where: ChiTietPhieuNhapWhereUniqueInput
    create: XOR<ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput, ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput>
  }

  export type ChiTietPhieuNhapCreateManyPhieu_nhap_khoInputEnvelope = {
    data: ChiTietPhieuNhapCreateManyPhieu_nhap_khoInput | ChiTietPhieuNhapCreateManyPhieu_nhap_khoInput[]
  }

  export type NhaCungCapUpsertWithoutPhieu_nhap_khosInput = {
    update: XOR<NhaCungCapUpdateWithoutPhieu_nhap_khosInput, NhaCungCapUncheckedUpdateWithoutPhieu_nhap_khosInput>
    create: XOR<NhaCungCapCreateWithoutPhieu_nhap_khosInput, NhaCungCapUncheckedCreateWithoutPhieu_nhap_khosInput>
    where?: NhaCungCapWhereInput
  }

  export type NhaCungCapUpdateToOneWithWhereWithoutPhieu_nhap_khosInput = {
    where?: NhaCungCapWhereInput
    data: XOR<NhaCungCapUpdateWithoutPhieu_nhap_khosInput, NhaCungCapUncheckedUpdateWithoutPhieu_nhap_khosInput>
  }

  export type NhaCungCapUpdateWithoutPhieu_nhap_khosInput = {
    ten_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    dia_chi?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    san_phams?: SanPhamUpdateManyWithoutNha_cung_capNestedInput
  }

  export type NhaCungCapUncheckedUpdateWithoutPhieu_nhap_khosInput = {
    ten_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    dia_chi?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    san_phams?: SanPhamUncheckedUpdateManyWithoutNha_cung_capNestedInput
  }

  export type NguoiDungUpsertWithoutPhieu_nhap_khosInput = {
    update: XOR<NguoiDungUpdateWithoutPhieu_nhap_khosInput, NguoiDungUncheckedUpdateWithoutPhieu_nhap_khosInput>
    create: XOR<NguoiDungCreateWithoutPhieu_nhap_khosInput, NguoiDungUncheckedCreateWithoutPhieu_nhap_khosInput>
    where?: NguoiDungWhereInput
  }

  export type NguoiDungUpdateToOneWithWhereWithoutPhieu_nhap_khosInput = {
    where?: NguoiDungWhereInput
    data: XOR<NguoiDungUpdateWithoutPhieu_nhap_khosInput, NguoiDungUncheckedUpdateWithoutPhieu_nhap_khosInput>
  }

  export type NguoiDungUpdateWithoutPhieu_nhap_khosInput = {
    ten_dang_nhap?: StringFieldUpdateOperationsInput | string
    mat_khau?: NullableStringFieldUpdateOperationsInput | string | null
    ho_ten?: NullableStringFieldUpdateOperationsInput | string | null
    vai_tro?: EnumVaiTroFieldUpdateOperationsInput | $Enums.VaiTro
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    gioi_tinh?: NullableEnumisGenderFieldUpdateOperationsInput | $Enums.isGender | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    so_dien_thoai?: NullableStringFieldUpdateOperationsInput | string | null
    ngay_cap_nhat?: DateTimeFieldUpdateOperationsInput | Date | string
    id_mxh?: NullableStringFieldUpdateOperationsInput | string | null
    loai_mxh?: NullableEnumloaiXhFieldUpdateOperationsInput | $Enums.loaiXh | null
    hoa_don_bans?: HoaDonBanUpdateManyWithoutNguoi_dungNestedInput
  }

  export type NguoiDungUncheckedUpdateWithoutPhieu_nhap_khosInput = {
    ten_dang_nhap?: StringFieldUpdateOperationsInput | string
    mat_khau?: NullableStringFieldUpdateOperationsInput | string | null
    ho_ten?: NullableStringFieldUpdateOperationsInput | string | null
    vai_tro?: EnumVaiTroFieldUpdateOperationsInput | $Enums.VaiTro
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    gioi_tinh?: NullableEnumisGenderFieldUpdateOperationsInput | $Enums.isGender | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    so_dien_thoai?: NullableStringFieldUpdateOperationsInput | string | null
    ngay_cap_nhat?: DateTimeFieldUpdateOperationsInput | Date | string
    id_mxh?: NullableStringFieldUpdateOperationsInput | string | null
    loai_mxh?: NullableEnumloaiXhFieldUpdateOperationsInput | $Enums.loaiXh | null
    hoa_don_bans?: HoaDonBanUncheckedUpdateManyWithoutNguoi_dungNestedInput
  }

  export type ChiTietPhieuNhapUpsertWithWhereUniqueWithoutPhieu_nhap_khoInput = {
    where: ChiTietPhieuNhapWhereUniqueInput
    update: XOR<ChiTietPhieuNhapUpdateWithoutPhieu_nhap_khoInput, ChiTietPhieuNhapUncheckedUpdateWithoutPhieu_nhap_khoInput>
    create: XOR<ChiTietPhieuNhapCreateWithoutPhieu_nhap_khoInput, ChiTietPhieuNhapUncheckedCreateWithoutPhieu_nhap_khoInput>
  }

  export type ChiTietPhieuNhapUpdateWithWhereUniqueWithoutPhieu_nhap_khoInput = {
    where: ChiTietPhieuNhapWhereUniqueInput
    data: XOR<ChiTietPhieuNhapUpdateWithoutPhieu_nhap_khoInput, ChiTietPhieuNhapUncheckedUpdateWithoutPhieu_nhap_khoInput>
  }

  export type ChiTietPhieuNhapUpdateManyWithWhereWithoutPhieu_nhap_khoInput = {
    where: ChiTietPhieuNhapScalarWhereInput
    data: XOR<ChiTietPhieuNhapUpdateManyMutationInput, ChiTietPhieuNhapUncheckedUpdateManyWithoutPhieu_nhap_khoInput>
  }

  export type ChiTietPhieuNhapScalarWhereInput = {
    AND?: ChiTietPhieuNhapScalarWhereInput | ChiTietPhieuNhapScalarWhereInput[]
    OR?: ChiTietPhieuNhapScalarWhereInput[]
    NOT?: ChiTietPhieuNhapScalarWhereInput | ChiTietPhieuNhapScalarWhereInput[]
    id?: StringFilter<"ChiTietPhieuNhap"> | string
    id_phieu_nhap?: StringFilter<"ChiTietPhieuNhap"> | string
    id_san_pham?: StringFilter<"ChiTietPhieuNhap"> | string
    so_luong?: IntFilter<"ChiTietPhieuNhap"> | number
    gia_nhap_thuc_te?: FloatFilter<"ChiTietPhieuNhap"> | number
  }

  export type DanhMucCreateWithoutSan_phamsInput = {
    id?: string
    ten_danh_muc: string
    mo_ta?: string | null
  }

  export type DanhMucUncheckedCreateWithoutSan_phamsInput = {
    id?: string
    ten_danh_muc: string
    mo_ta?: string | null
  }

  export type DanhMucCreateOrConnectWithoutSan_phamsInput = {
    where: DanhMucWhereUniqueInput
    create: XOR<DanhMucCreateWithoutSan_phamsInput, DanhMucUncheckedCreateWithoutSan_phamsInput>
  }

  export type NhaCungCapCreateWithoutSan_phamsInput = {
    id?: string
    ten_nha_cung_cap: string
    so_dien_thoai: string
    dia_chi: string
    tien_no?: number
    phieu_nhap_khos?: PhieuNhapKhoCreateNestedManyWithoutNha_cung_capInput
  }

  export type NhaCungCapUncheckedCreateWithoutSan_phamsInput = {
    id?: string
    ten_nha_cung_cap: string
    so_dien_thoai: string
    dia_chi: string
    tien_no?: number
    phieu_nhap_khos?: PhieuNhapKhoUncheckedCreateNestedManyWithoutNha_cung_capInput
  }

  export type NhaCungCapCreateOrConnectWithoutSan_phamsInput = {
    where: NhaCungCapWhereUniqueInput
    create: XOR<NhaCungCapCreateWithoutSan_phamsInput, NhaCungCapUncheckedCreateWithoutSan_phamsInput>
  }

  export type ChiTietPhieuNhapCreateWithoutSan_phamInput = {
    id?: string
    so_luong: number
    gia_nhap_thuc_te: number
    phieu_nhap_kho: PhieuNhapKhoCreateNestedOneWithoutChi_tiet_phieu_nhapsInput
  }

  export type ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput = {
    id?: string
    id_phieu_nhap: string
    so_luong: number
    gia_nhap_thuc_te: number
  }

  export type ChiTietPhieuNhapCreateOrConnectWithoutSan_phamInput = {
    where: ChiTietPhieuNhapWhereUniqueInput
    create: XOR<ChiTietPhieuNhapCreateWithoutSan_phamInput, ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput>
  }

  export type ChiTietPhieuNhapCreateManySan_phamInputEnvelope = {
    data: ChiTietPhieuNhapCreateManySan_phamInput | ChiTietPhieuNhapCreateManySan_phamInput[]
  }

  export type ChiTietHoaDonCreateWithoutSan_phamInput = {
    id?: string
    so_luong: number
    gia_ban_thuc_te: number
    hoa_don_ban: HoaDonBanCreateNestedOneWithoutChi_tiet_hoa_donsInput
  }

  export type ChiTietHoaDonUncheckedCreateWithoutSan_phamInput = {
    id?: string
    id_hoa_don: string
    so_luong: number
    gia_ban_thuc_te: number
  }

  export type ChiTietHoaDonCreateOrConnectWithoutSan_phamInput = {
    where: ChiTietHoaDonWhereUniqueInput
    create: XOR<ChiTietHoaDonCreateWithoutSan_phamInput, ChiTietHoaDonUncheckedCreateWithoutSan_phamInput>
  }

  export type ChiTietHoaDonCreateManySan_phamInputEnvelope = {
    data: ChiTietHoaDonCreateManySan_phamInput | ChiTietHoaDonCreateManySan_phamInput[]
  }

  export type DanhMucUpsertWithoutSan_phamsInput = {
    update: XOR<DanhMucUpdateWithoutSan_phamsInput, DanhMucUncheckedUpdateWithoutSan_phamsInput>
    create: XOR<DanhMucCreateWithoutSan_phamsInput, DanhMucUncheckedCreateWithoutSan_phamsInput>
    where?: DanhMucWhereInput
  }

  export type DanhMucUpdateToOneWithWhereWithoutSan_phamsInput = {
    where?: DanhMucWhereInput
    data: XOR<DanhMucUpdateWithoutSan_phamsInput, DanhMucUncheckedUpdateWithoutSan_phamsInput>
  }

  export type DanhMucUpdateWithoutSan_phamsInput = {
    ten_danh_muc?: StringFieldUpdateOperationsInput | string
    mo_ta?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DanhMucUncheckedUpdateWithoutSan_phamsInput = {
    ten_danh_muc?: StringFieldUpdateOperationsInput | string
    mo_ta?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NhaCungCapUpsertWithoutSan_phamsInput = {
    update: XOR<NhaCungCapUpdateWithoutSan_phamsInput, NhaCungCapUncheckedUpdateWithoutSan_phamsInput>
    create: XOR<NhaCungCapCreateWithoutSan_phamsInput, NhaCungCapUncheckedCreateWithoutSan_phamsInput>
    where?: NhaCungCapWhereInput
  }

  export type NhaCungCapUpdateToOneWithWhereWithoutSan_phamsInput = {
    where?: NhaCungCapWhereInput
    data: XOR<NhaCungCapUpdateWithoutSan_phamsInput, NhaCungCapUncheckedUpdateWithoutSan_phamsInput>
  }

  export type NhaCungCapUpdateWithoutSan_phamsInput = {
    ten_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    dia_chi?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    phieu_nhap_khos?: PhieuNhapKhoUpdateManyWithoutNha_cung_capNestedInput
  }

  export type NhaCungCapUncheckedUpdateWithoutSan_phamsInput = {
    ten_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    so_dien_thoai?: StringFieldUpdateOperationsInput | string
    dia_chi?: StringFieldUpdateOperationsInput | string
    tien_no?: FloatFieldUpdateOperationsInput | number
    phieu_nhap_khos?: PhieuNhapKhoUncheckedUpdateManyWithoutNha_cung_capNestedInput
  }

  export type ChiTietPhieuNhapUpsertWithWhereUniqueWithoutSan_phamInput = {
    where: ChiTietPhieuNhapWhereUniqueInput
    update: XOR<ChiTietPhieuNhapUpdateWithoutSan_phamInput, ChiTietPhieuNhapUncheckedUpdateWithoutSan_phamInput>
    create: XOR<ChiTietPhieuNhapCreateWithoutSan_phamInput, ChiTietPhieuNhapUncheckedCreateWithoutSan_phamInput>
  }

  export type ChiTietPhieuNhapUpdateWithWhereUniqueWithoutSan_phamInput = {
    where: ChiTietPhieuNhapWhereUniqueInput
    data: XOR<ChiTietPhieuNhapUpdateWithoutSan_phamInput, ChiTietPhieuNhapUncheckedUpdateWithoutSan_phamInput>
  }

  export type ChiTietPhieuNhapUpdateManyWithWhereWithoutSan_phamInput = {
    where: ChiTietPhieuNhapScalarWhereInput
    data: XOR<ChiTietPhieuNhapUpdateManyMutationInput, ChiTietPhieuNhapUncheckedUpdateManyWithoutSan_phamInput>
  }

  export type ChiTietHoaDonUpsertWithWhereUniqueWithoutSan_phamInput = {
    where: ChiTietHoaDonWhereUniqueInput
    update: XOR<ChiTietHoaDonUpdateWithoutSan_phamInput, ChiTietHoaDonUncheckedUpdateWithoutSan_phamInput>
    create: XOR<ChiTietHoaDonCreateWithoutSan_phamInput, ChiTietHoaDonUncheckedCreateWithoutSan_phamInput>
  }

  export type ChiTietHoaDonUpdateWithWhereUniqueWithoutSan_phamInput = {
    where: ChiTietHoaDonWhereUniqueInput
    data: XOR<ChiTietHoaDonUpdateWithoutSan_phamInput, ChiTietHoaDonUncheckedUpdateWithoutSan_phamInput>
  }

  export type ChiTietHoaDonUpdateManyWithWhereWithoutSan_phamInput = {
    where: ChiTietHoaDonScalarWhereInput
    data: XOR<ChiTietHoaDonUpdateManyMutationInput, ChiTietHoaDonUncheckedUpdateManyWithoutSan_phamInput>
  }

  export type SanPhamCreateManyDanh_mucInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    id_nha_cung_cap: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
  }

  export type SanPhamUpdateWithoutDanh_mucInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    nha_cung_cap?: NhaCungCapUpdateOneWithoutSan_phamsNestedInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUpdateManyWithoutSan_phamNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUpdateManyWithoutSan_phamNestedInput
  }

  export type SanPhamUncheckedUpdateWithoutDanh_mucInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedUpdateManyWithoutSan_phamNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedUpdateManyWithoutSan_phamNestedInput
  }

  export type SanPhamUncheckedUpdateManyWithoutDanh_mucInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ChiTietHoaDonCreateManyHoa_don_banInput = {
    id?: string
    id_san_pham: string
    so_luong: number
    gia_ban_thuc_te: number
  }

  export type ChiTietHoaDonUpdateWithoutHoa_don_banInput = {
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
    san_pham?: SanPhamUpdateOneRequiredWithoutChi_tiet_hoa_donsNestedInput
  }

  export type ChiTietHoaDonUncheckedUpdateWithoutHoa_don_banInput = {
    id_san_pham?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietHoaDonUncheckedUpdateManyWithoutHoa_don_banInput = {
    id_san_pham?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type HoaDonBanCreateManyKhach_hangInput = {
    id?: string
    id_nguoi_dung: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
  }

  export type HoaDonBanUpdateWithoutKhach_hangInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    nguoi_dung?: NguoiDungUpdateOneRequiredWithoutHoa_don_bansNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUpdateManyWithoutHoa_don_banNestedInput
  }

  export type HoaDonBanUncheckedUpdateWithoutKhach_hangInput = {
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedUpdateManyWithoutHoa_don_banNestedInput
  }

  export type HoaDonBanUncheckedUpdateManyWithoutKhach_hangInput = {
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PhieuNhapKhoCreateManyNguoi_dungInput = {
    id?: string
    id_nha_cung_cap: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
  }

  export type HoaDonBanCreateManyNguoi_dungInput = {
    id?: string
    id_khach_hang: string
    tong_tien: number
    tien_khach_dua: number
    phuong_thuc_thanh_toan?: string
    trang_thai?: string
    ngay_tao?: Date | string
  }

  export type PhieuNhapKhoUpdateWithoutNguoi_dungInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    nha_cung_cap?: NhaCungCapUpdateOneRequiredWithoutPhieu_nhap_khosNestedInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUpdateManyWithoutPhieu_nhap_khoNestedInput
  }

  export type PhieuNhapKhoUncheckedUpdateWithoutNguoi_dungInput = {
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedUpdateManyWithoutPhieu_nhap_khoNestedInput
  }

  export type PhieuNhapKhoUncheckedUpdateManyWithoutNguoi_dungInput = {
    id_nha_cung_cap?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HoaDonBanUpdateWithoutNguoi_dungInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    khach_hang?: KhachHangUpdateOneWithoutHoa_don_bansNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUpdateManyWithoutHoa_don_banNestedInput
  }

  export type HoaDonBanUncheckedUpdateWithoutNguoi_dungInput = {
    id_khach_hang?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedUpdateManyWithoutHoa_don_banNestedInput
  }

  export type HoaDonBanUncheckedUpdateManyWithoutNguoi_dungInput = {
    id_khach_hang?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_khach_dua?: FloatFieldUpdateOperationsInput | number
    phuong_thuc_thanh_toan?: StringFieldUpdateOperationsInput | string
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SanPhamCreateManyNha_cung_capInput = {
    id?: string
    ma_vach?: string | null
    ten_san_pham: string
    id_danh_muc: string
    don_vi_tinh: string
    gia_nhap: number
    gia_ban: number
    so_luong_ton?: number
    ngay_tao?: Date | string
    ngay_cap_nhat?: Date | string | null
  }

  export type PhieuNhapKhoCreateManyNha_cung_capInput = {
    id?: string
    id_nguoi_dung: string
    tong_tien: number
    tien_da_tra?: number
    trang_thai?: string
    ngay_tao?: Date | string
  }

  export type SanPhamUpdateWithoutNha_cung_capInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    danh_muc?: DanhMucUpdateOneRequiredWithoutSan_phamsNestedInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUpdateManyWithoutSan_phamNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUpdateManyWithoutSan_phamNestedInput
  }

  export type SanPhamUncheckedUpdateWithoutNha_cung_capInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    id_danh_muc?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedUpdateManyWithoutSan_phamNestedInput
    chi_tiet_hoa_dons?: ChiTietHoaDonUncheckedUpdateManyWithoutSan_phamNestedInput
  }

  export type SanPhamUncheckedUpdateManyWithoutNha_cung_capInput = {
    ma_vach?: NullableStringFieldUpdateOperationsInput | string | null
    ten_san_pham?: StringFieldUpdateOperationsInput | string
    id_danh_muc?: StringFieldUpdateOperationsInput | string
    don_vi_tinh?: StringFieldUpdateOperationsInput | string
    gia_nhap?: FloatFieldUpdateOperationsInput | number
    gia_ban?: FloatFieldUpdateOperationsInput | number
    so_luong_ton?: IntFieldUpdateOperationsInput | number
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    ngay_cap_nhat?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PhieuNhapKhoUpdateWithoutNha_cung_capInput = {
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    nguoi_dung?: NguoiDungUpdateOneRequiredWithoutPhieu_nhap_khosNestedInput
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUpdateManyWithoutPhieu_nhap_khoNestedInput
  }

  export type PhieuNhapKhoUncheckedUpdateWithoutNha_cung_capInput = {
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
    chi_tiet_phieu_nhaps?: ChiTietPhieuNhapUncheckedUpdateManyWithoutPhieu_nhap_khoNestedInput
  }

  export type PhieuNhapKhoUncheckedUpdateManyWithoutNha_cung_capInput = {
    id_nguoi_dung?: StringFieldUpdateOperationsInput | string
    tong_tien?: FloatFieldUpdateOperationsInput | number
    tien_da_tra?: FloatFieldUpdateOperationsInput | number
    trang_thai?: StringFieldUpdateOperationsInput | string
    ngay_tao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChiTietPhieuNhapCreateManyPhieu_nhap_khoInput = {
    id?: string
    id_san_pham: string
    so_luong: number
    gia_nhap_thuc_te: number
  }

  export type ChiTietPhieuNhapUpdateWithoutPhieu_nhap_khoInput = {
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
    san_pham?: SanPhamUpdateOneRequiredWithoutChi_tiet_phieu_nhapsNestedInput
  }

  export type ChiTietPhieuNhapUncheckedUpdateWithoutPhieu_nhap_khoInput = {
    id_san_pham?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietPhieuNhapUncheckedUpdateManyWithoutPhieu_nhap_khoInput = {
    id_san_pham?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietPhieuNhapCreateManySan_phamInput = {
    id?: string
    id_phieu_nhap: string
    so_luong: number
    gia_nhap_thuc_te: number
  }

  export type ChiTietHoaDonCreateManySan_phamInput = {
    id?: string
    id_hoa_don: string
    so_luong: number
    gia_ban_thuc_te: number
  }

  export type ChiTietPhieuNhapUpdateWithoutSan_phamInput = {
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
    phieu_nhap_kho?: PhieuNhapKhoUpdateOneRequiredWithoutChi_tiet_phieu_nhapsNestedInput
  }

  export type ChiTietPhieuNhapUncheckedUpdateWithoutSan_phamInput = {
    id_phieu_nhap?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietPhieuNhapUncheckedUpdateManyWithoutSan_phamInput = {
    id_phieu_nhap?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_nhap_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietHoaDonUpdateWithoutSan_phamInput = {
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
    hoa_don_ban?: HoaDonBanUpdateOneRequiredWithoutChi_tiet_hoa_donsNestedInput
  }

  export type ChiTietHoaDonUncheckedUpdateWithoutSan_phamInput = {
    id_hoa_don?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
  }

  export type ChiTietHoaDonUncheckedUpdateManyWithoutSan_phamInput = {
    id_hoa_don?: StringFieldUpdateOperationsInput | string
    so_luong?: IntFieldUpdateOperationsInput | number
    gia_ban_thuc_te?: FloatFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}